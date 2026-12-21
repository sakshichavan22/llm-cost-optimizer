
import {
  optimizeWorkload,
  calculateRoutingSavings,
  calculateCachingSavings,
  calculateBatchSavings,
} from "./engine/costOptimizer";
import { useEffect, useState } from "react";
import "./App.css";

const providers = [
  { name: "OpenAI", model: "GPT-4o", cost: "$420.00", color: "green" },
  { name: "Anthropic", model: "Claude Sonnet", cost: "$285.00", color: "orange" },
  { name: "Google Gemini", model: "Gemini Pro", cost: "$195.00", color: "blue" },
  { name: "Mistral AI", model: "Mistral Large", cost: "$160.00", color: "purple" },
  { name: "DeepSeek", model: "DeepSeek V3", cost: "$125.00", color: "orange" },
  { name: "Meta Llama", model: "Llama 3.3", cost: "$85.00", color: "blue" },
];

const chartData = [
  { month: "Jul", current: 75, optimized: 45 },
  { month: "Aug", current: 85, optimized: 52 },
  { month: "Sep", current: 65, optimized: 40 },
  { month: "Oct", current: 95, optimized: 58 },
  { month: "Nov", current: 80, optimized: 48 },
  { month: "Dec", current: 100, optimized: 55 },
];

type ParsedWorkload = {
  id: string;
  name: string;
  taskType: string;
  monthlyRequests: number;
  inputTokens: number;
  outputTokens: number;
  minimumQualityTier: number;
  repeatedPrefixRate: number;
  batchEligibleRate: number;
  mustStayFrontier: boolean;
  inferredFields: string[];
};

const STORAGE_KEY = "meterline-saved-workloads";

function loadSavedWorkloads(): ParsedWorkload[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return [];

    const parsed = JSON.parse(saved);

    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (item): item is ParsedWorkload =>
        item &&
        typeof item.id === "string" &&
        typeof item.name === "string" &&
        typeof item.monthlyRequests === "number" &&
        typeof item.inputTokens === "number" &&
        typeof item.outputTokens === "number"
    );
  } catch {
    return [];
  }
}

function App() {
  const [active, setActive] = useState("Overview");
  const [requests, setRequests] = useState(100000);
  const [inputTokens, setInputTokens] = useState(1000);
  const [outputTokens, setOutputTokens] = useState(500);
  const [inputPrice, setInputPrice] = useState(2.5);
  const [outputPrice, setOutputPrice] = useState(10);
  const [showCalculator, setShowCalculator] = useState(false);

  const [description, setDescription] = useState("");
  const [isParsing, setIsParsing] = useState(false);
  const [parseError, setParseError] = useState("");
  const [parsedWorkloads, setParsedWorkloads] = useState<ParsedWorkload[]>([]);
  const [selectedWorkload, setSelectedWorkload] = useState(-1);
  const [appliedWorkloadName, setAppliedWorkloadName] = useState("");

  // Saved workloads are loaded from browser storage.
  const [savedWorkloads, setSavedWorkloads] =
    useState<ParsedWorkload[]>(loadSavedWorkloads);

  // Automatically persist saved workloads.
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(savedWorkloads)
      );
    } catch {
      setParseError(
        "Unable to save workloads in this browser. Check available storage."
      );
    }
  }, [savedWorkloads]);

  async function handleParseWorkload() {
    if (!description.trim()) {
      setParseError("Please describe your AI workload first.");
      return;
    }

    setIsParsing(true);
    setParseError("");
    setParsedWorkloads([]);
    setSelectedWorkload(-1);
    setAppliedWorkloadName("");

    try {
      const response = await fetch("/api/parse-workload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ description }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to parse your workload.");
      }

      if (!Array.isArray(data.workloads) || data.workloads.length === 0) {
        throw new Error(
          "No workloads were extracted. Please try manual entry."
        );
      }

      const validWorkloads: ParsedWorkload[] = data.workloads;

      setParsedWorkloads(validWorkloads);
      setSelectedWorkload(0);

      // Save newly analyzed workloads without duplicating existing IDs.
      setSavedWorkloads((previous) => {
        const combined = [...previous];

        validWorkloads.forEach((workload) => {
          const existingIndex = combined.findIndex(
            (item) => item.id === workload.id
          );

          if (existingIndex >= 0) {
            combined[existingIndex] = workload;
          } else {
            combined.push(workload);
          }
        });

        return combined;
      });
    } catch (error) {
      setParseError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try manual entry."
      );
    } finally {
      setIsParsing(false);
    }
  }

  function applyParsedWorkload(
    workload: ParsedWorkload,
    index: number
  ) {
    setRequests(workload.monthlyRequests);
    setInputTokens(workload.inputTokens);
    setOutputTokens(workload.outputTokens);
    setSelectedWorkload(index);
    setAppliedWorkloadName(workload.name);
    setShowCalculator(true);
    setActive("Overview");
  }

  function deleteSavedWorkload(id: string) {
    setSavedWorkloads((previous) =>
      previous.filter((workload) => workload.id !== id)
    );
  }

  const currentModel = {
    name: "GPT-4o",
    provider: "OpenAI",
    inputPrice,
    outputPrice,
    qualityTier: 3,
  };

  const availableModels = [
    currentModel,
    {
      name: "GPT-4o mini",
      provider: "OpenAI",
      inputPrice: 0.15,
      outputPrice: 0.60,
      qualityTier: 2,
    },
    {
      name: "Gemini Flash",
      provider: "Google",
      inputPrice: 0.10,
      outputPrice: 0.40,
      qualityTier: 2,
    },
    {
      name: "Claude Sonnet",
      provider: "Anthropic",
      inputPrice: 3,
      outputPrice: 15,
      qualityTier: 3,
    },
  ];

  const optimization = optimizeWorkload({
    monthlyRequests: requests,
    inputTokens,
    outputTokens,
    currentModel,
    availableModels,
    minimumQualityTier:
      selectedWorkload >= 0
        ? parsedWorkloads[selectedWorkload]?.minimumQualityTier ?? 2
        : 2,
  });

  const currentCost = optimization.currentCost;
  const optimizedCost = optimization.optimizedCost;
  const savings = optimization.monthlySavings;
  const savingsPercent = optimization.savingsPercentage;

  const routing = calculateRoutingSavings(
    requests,
    inputTokens,
    outputTokens,
    inputPrice,
    outputPrice,
    0.10,
    0.40
  );

  const caching = calculateCachingSavings(
    requests,
    inputTokens,
    inputPrice,
    0.5,
    inputPrice * 0.5
  );

  const batch = calculateBatchSavings(
    requests,
    inputTokens,
    outputTokens,
    inputPrice,
    outputPrice,
    0.5
  );

  const navigation = [
    { name: "Overview", icon: "▦" },
    { name: "Cost Analysis", icon: "◷" },
    { name: "Models", icon: "◇" },
    { name: "Optimization", icon: "✧" },
    { name: "Reports", icon: "▤" },
  ];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">M</div>
          <div>
            <h2>meterline</h2>
            <span>LLM COST OPTIMIZER</span>
          </div>
        </div>

        <div className="workspace">
          <div className="workspace-avatar">W</div>
          <div>
            <strong>My Workspace</strong>
            <span>Free plan</span>
          </div>
          <span className="workspace-arrow">⌄</span>
        </div>

        <p className="nav-heading">WORKSPACE</p>

        <nav className="navigation" aria-label="Main navigation">
          {navigation.map((item) => (
            <button
              key={item.name}
              type="button"
              className={`nav-item ${active === item.name ? "active" : ""}`}
              onClick={() => setActive(item.name)}
              aria-current={active === item.name ? "page" : undefined}
            >
              <span className="nav-icon" aria-hidden="true">
                {item.icon}
              </span>
              {item.name}
              {item.name === "Reports" && (
                <span className="nav-count">3</span>
              )}
            </button>
          ))}
        </nav>

        <p className="nav-heading settings-heading">PREFERENCES</p>

        <button
          type="button"
          className={`nav-item ${active === "Settings" ? "active" : ""}`}
          onClick={() => setActive("Settings")}
        >
          <span className="nav-icon" aria-hidden="true">⚙</span>
          Settings
        </button>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon" aria-hidden="true">?</div>
            <strong>Need help?</strong>
            <p>Explore our documentation and guides.</p>
            <button type="button" onClick={() => setActive("Help Center")}>
              Visit help center →
            </button>
          </div>

          <div className="profile">
            <div className="profile-avatar">SC</div>
            <div>
              <strong>My Account</strong>
              <span>Administrator</span>
            </div>
            <span className="profile-dots" aria-hidden="true">•••</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span> <strong>{active}</strong>
          </div>

          <div className="top-actions">
            <div className="status">
              <span className="status-dot"></span>
              All systems operational
            </div>
            <button
              type="button"
              className="icon-button"
              title="Notifications"
              aria-label="Notifications"
            >
              ♧
            </button>
            <div className="top-avatar">SC</div>
          </div>
        </header>

        <div className="page-content">
          <div className="welcome-row">
            <div>
              <p className="eyebrow">MONITOR YOUR AI SPENDING</p>
              <h1>{active === "Overview" ? "Overview" : active}</h1>
              <p className="page-description">
                Track, analyze, and optimize your LLM infrastructure costs.
              </p>
            </div>

            <div className="header-buttons">
              <button
                type="button"
                className="secondary-button"
                onClick={() => setShowCalculator(!showCalculator)}
              >
                + Add workload
              </button>
              <button
                type="button"
                className="primary-button"
                onClick={() => window.print()}
              >
                ↓ Export report
              </button>
            </div>
          </div>

          <section className="panel" style={{ marginBottom: "24px" }}>
            <div className="panel-header">
              <div>
                <h3>✧ Describe your AI workload</h3>
                <p>
                  Use Gemini AI to convert a plain-English description into
                  structured workload information.
                </p>
              </div>
              <span className="recommendation-count">AI</span>
            </div>

            <label htmlFor="workload-description">
              Describe your workload
            </label>

            <textarea
              id="workload-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your AI application, monthly requests, input/output tokens, quality requirements, caching and batch processing needs."
              maxLength={4000}
              rows={4}
              style={{
                width: "100%",
                padding: "14px",
                marginTop: "10px",
                border: "1px solid #dce1eb",
                borderRadius: "10px",
                resize: "vertical",
                font: "inherit",
              }}
            />

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "12px",
                marginTop: "12px",
              }}
            >
              <span style={{ fontSize: "12px", color: "#737b8e" }}>
                {description.length}/4000 characters · Gemini API
              </span>

              <button
                type="button"
                className="primary-button"
                onClick={handleParseWorkload}
                disabled={isParsing || !description.trim()}
              >
                {isParsing ? "Analyzing workload..." : "✧ Analyze with Gemini"}
              </button>
            </div>

            {isParsing && (
              <p role="status" style={{ marginTop: "14px", color: "#6555c7" }}>
                Gemini is extracting your workload information. Please wait...
              </p>
            )}

            {parseError && (
              <p role="alert" style={{ marginTop: "14px", color: "#c0392b" }}>
                {parseError}
              </p>
            )}

            {/* Previously saved workloads */}
            {savedWorkloads.length > 0 && (
              <div style={{ marginTop: "22px" }}>
                <div className="panel-header">
                  <div>
                    <h3>Saved workloads</h3>
                    <p style={{ color: "#737b8e", fontSize: "13px" }}>
                      Your previously analyzed workloads are saved in this
                      browser.
                    </p>
                  </div>
                  <span className="recommendation-count">
                    {savedWorkloads.length}
                  </span>
                </div>

                {savedWorkloads.map((workload) => (
                  <div
                    key={workload.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "12px",
                      flexWrap: "wrap",
                      padding: "12px",
                      marginTop: "10px",
                      border: "1px solid #e1e5ee",
                      borderRadius: "10px",
                    }}
                  >
                    <div>
                      <strong>{workload.name}</strong>
                      <p style={{ fontSize: "12px", color: "#737b8e" }}>
                        {workload.taskType} ·{" "}
                        {workload.monthlyRequests.toLocaleString()} requests/month
                      </p>
                    </div>

                    <div style={{ display: "flex", gap: "8px" }}>
                      <button
                        type="button"
                        className="primary-button"
                        onClick={() => {
                          setParsedWorkloads([workload]);
                          applyParsedWorkload(workload, 0);
                        }}
                      >
                        Load workload
                      </button>

                      <button
                        type="button"
                        className="secondary-button"
                        onClick={() => deleteSavedWorkload(workload.id)}
                        aria-label={`Delete ${workload.name}`}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Newly extracted workloads */}
            {parsedWorkloads.length > 0 && (
              <div style={{ marginTop: "22px" }}>
                <h3>Extracted workloads</h3>
                <p style={{ color: "#737b8e", fontSize: "13px" }}>
                  Review the extracted values and select a workload to use in
                  the cost calculator. Estimated fields are identified below.
                </p>

                {parsedWorkloads.map((workload, index) => (
                  <div
                    key={workload.id}
                    style={{
                      border:
                        selectedWorkload === index
                          ? "2px solid #7564d8"
                          : "1px solid #e1e5ee",
                      borderRadius: "10px",
                      padding: "16px",
                      marginTop: "12px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: "12px",
                        flexWrap: "wrap",
                      }}
                    >
                      <strong>{workload.name}</strong>
                      <span style={{ fontSize: "12px", color: "#6555c7" }}>
                        {workload.taskType}
                      </span>
                    </div>

                    <div className="calculator-grid" style={{ marginTop: "12px" }}>
                      <div>
                        <strong>
                          {workload.monthlyRequests.toLocaleString()}
                        </strong>
                        <p>Monthly requests</p>
                      </div>
                      <div>
                        <strong>
                          {workload.inputTokens.toLocaleString()}
                        </strong>
                        <p>Input tokens/request</p>
                      </div>
                      <div>
                        <strong>
                          {workload.outputTokens.toLocaleString()}
                        </strong>
                        <p>Output tokens/request</p>
                      </div>
                      <div>
                        <strong>{workload.minimumQualityTier}</strong>
                        <p>Minimum quality tier</p>
                      </div>
                    </div>

                    {workload.inferredFields?.length > 0 && (
                      <p
                        style={{
                          fontSize: "12px",
                          color: "#a36b17",
                          marginTop: "10px",
                        }}
                      >
                        Estimated fields: {workload.inferredFields.join(", ")}
                      </p>
                    )}

                    <button
                      type="button"
                      className="primary-button"
                      style={{ marginTop: "12px" }}
                      onClick={() => applyParsedWorkload(workload, index)}
                    >
                      {appliedWorkloadName === workload.name
                        ? "✓ Workload applied"
                        : "Use this workload"}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {showCalculator && (
            <section className="calculator-panel">
              <div className="section-heading">
                <div>
                  <h3>Workload calculator</h3>
                  <p>
                    {appliedWorkloadName
                      ? `Currently using: ${appliedWorkloadName}`
                      : "Review and edit your workload assumptions."}
                  </p>
                </div>
                <button
                  type="button"
                  className="close-button"
                  aria-label="Close workload calculator"
                  onClick={() => setShowCalculator(false)}
                >
                  ✕
                </button>
              </div>

              <div className="calculator-grid">
                <label>
                  Monthly requests
                  <input
                    type="number"
                    min="0"
                    value={requests}
                    onChange={(e) =>
                      setRequests(Math.max(0, Number(e.target.value)))
                    }
                  />
                </label>

                <label>
                  Input tokens per request
                  <input
                    type="number"
                    min="0"
                    value={inputTokens}
                    onChange={(e) =>
                      setInputTokens(Math.max(0, Number(e.target.value)))
                    }
                  />
                </label>

                <label>
                  Output tokens per request
                  <input
                    type="number"
                    min="0"
                    value={outputTokens}
                    onChange={(e) =>
                      setOutputTokens(Math.max(0, Number(e.target.value)))
                    }
                  />
                </label>

                <label>
                  Input price per million tokens ($)
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={inputPrice}
                    onChange={(e) =>
                      setInputPrice(Math.max(0, Number(e.target.value)))
                    }
                  />
                </label>

                <label>
                  Output price per million tokens ($)
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={outputPrice}
                    onChange={(e) =>
                      setOutputPrice(Math.max(0, Number(e.target.value)))
                    }
                  />
                </label>
              </div>

              <p className="calculator-note">
                Estimated current monthly cost:{" "}
                <strong>
                  $
                  {currentCost.toLocaleString("en-US", {
                    maximumFractionDigits: 2,
                  })}
                </strong>
              </p>
            </section>
          )}

          {active === "Overview" ? (
            <>
              <section className="stats-grid">
                <div className="stat-card">
                  <div className="stat-top">
                    <span>Total monthly spend</span>
                    <span className="stat-icon purple">＄</span>
                  </div>
                  <h2>
                    $
                    {currentCost.toLocaleString("en-US", {
                      maximumFractionDigits: 0,
                    })}
                  </h2>
                  <div className="stat-footer">
                    <span className="positive">Estimated</span>
                    <span>based on entered workload</span>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <span>Optimized spend</span>
                    <span className="stat-icon green">⌁</span>
                  </div>
                  <h2>
                    $
                    {optimizedCost.toLocaleString("en-US", {
                      maximumFractionDigits: 0,
                    })}
                  </h2>
                  <div className="stat-footer">
                    <span className="positive">↓ {savingsPercent.toFixed(1)}%</span>
                    <span>potential reduction</span>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <span>Monthly savings</span>
                    <span className="stat-icon blue">↘</span>
                  </div>
                  <h2>
                    $
                    {savings.toLocaleString("en-US", {
                      maximumFractionDigits: 0,
                    })}
                  </h2>
                  <div className="stat-footer">
                    <span className="positive">{savingsPercent.toFixed(1)}%</span>
                    <span>estimated savings</span>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <span>Available models</span>
                    <span className="stat-icon orange">◇</span>
                  </div>
                  <h2>{String(availableModels.length).padStart(2, "0")}</h2>
                  <div className="stat-footer">
                    <span className="neutral">Across 3 providers</span>
                  </div>
                </div>
              </section>

              <section className="middle-grid">
                <div className="panel spending-panel">
                  <div className="panel-header">
                    <div>
                      <h3>Spending overview</h3>
                      <p>Illustrative monthly comparison (sample data)</p>
                    </div>
                    <div>
                      <label htmlFor="spending-period">Spending period</label>
                      <select id="spending-period" defaultValue="6 months">
                        <option value="6 months">6 months</option>
                        <option value="12 months">12 months</option>
                      </select>
                    </div>
                  </div>

                  <div className="chart-legend">
                    <span>
                      <i className="legend-current"></i> Sample current spend
                    </span>
                    <span>
                      <i className="legend-optimized"></i> Sample optimized spend
                    </span>
                  </div>

                  <div className="chart">
                    <div className="y-labels">
                      <span>$15k</span>
                      <span>$10k</span>
                      <span>$5k</span>
                      <span>$0</span>
                    </div>
                    <div className="chart-area">
                      <div className="chart-grid-lines">
                        <i></i><i></i><i></i><i></i>
                      </div>
                      <div className="bars">
                        {chartData.map((item) => (
                          <div className="bar-group" key={item.month}>
                            <div className="bar-pair">
                              <div
                                className="bar current-bar"
                                style={{ height: `${item.current}%` }}
                                title="Illustrative current spend"
                              ></div>
                              <div
                                className="bar optimized-bar"
                                style={{ height: `${item.optimized}%` }}
                                title="Illustrative optimized spend"
                              ></div>
                            </div>
                            <span>{item.month}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="panel savings-panel">
                  <div className="panel-header">
                    <div>
                      <h3>Optimization impact</h3>
                      <p>Potential cost reduction</p>
                    </div>
                    <span className="more-button">•••</span>
                  </div>

                  <div className="savings-circle">
                    <div className="circle-inner">
                      <strong>{savingsPercent.toFixed(1)}%</strong>
                      <span>Cost reduction</span>
                    </div>
                  </div>

                  <div className="impact-summary">
                    <div>
                      <span className="impact-dot current-dot"></span>
                      Current spend
                      <strong>
                        $
                        {currentCost.toLocaleString("en-US", {
                          maximumFractionDigits: 0,
                        })}
                      </strong>
                    </div>
                    <div>
                      <span className="impact-dot optimized-dot"></span>
                      Optimized spend
                      <strong>
                        $
                        {optimizedCost.toLocaleString("en-US", {
                          maximumFractionDigits: 0,
                        })}
                      </strong>
                    </div>
                  </div>

                  <div className="savings-message">
                    <span>✧</span>
                    <p>
                      Estimated monthly savings of{" "}
                      <strong>
                        $
                        {savings.toLocaleString("en-US", {
                          maximumFractionDigits: 0,
                        })}
                      </strong>{" "}
                      through model optimization.
                    </p>
                  </div>
                </div>
              </section>

              <section className="bottom-grid">
                <div className="panel providers-panel">
                  <div className="panel-header">
                    <div>
                      <h3>Illustrative provider breakdown</h3>
                      <p>Sample provider distribution (not live billing data)</p>
                    </div>
                    <button
                      type="button"
                      className="text-button"
                      onClick={() => setActive("Models")}
                    >
                      View all →
                    </button>
                  </div>

                  <div className="provider-list">
                    {providers.map((provider, index) => {
                      const percentages = [33, 22, 15, 13, 10, 7];

                      return (
                        <div className="provider-row" key={provider.name}>
                          <div className={`provider-logo ${provider.color}`}>
                            {provider.name === "OpenAI"
                              ? "O"
                              : provider.name === "Anthropic"
                                ? "A"
                                : "G"}
                          </div>
                          <div className="provider-info">
                            <strong>{provider.name}</strong>
                            <span>{provider.model}</span>
                          </div>
                          <div className="provider-cost">
                            <strong>{provider.cost}</strong>
                            <span>{percentages[index]}% of sample total</span>
                          </div>
                          <div className="provider-progress">
                            <i style={{ width: `${percentages[index]}%` }}></i>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="panel recommendations-panel">
                  <div className="panel-header">
                    <div>
                      <h3>Quick recommendations</h3>
                      <p>Estimated opportunities based on assumptions</p>
                    </div>
                    <span className="recommendation-count">3</span>
                  </div>

                  <div className="recommendation">
                    <div className="recommendation-icon green">↘</div>
                    <div>
                      <strong>Use smaller models</strong>
                      <p>Route suitable tasks to lower-cost models.</p>
                      <span>
                        Estimated model savings: ${savings.toFixed(2)}/mo
                      </span>
                    </div>
                  </div>

                  <div className="recommendation">
                    <div className="recommendation-icon purple">◷</div>
                    <div>
                      <strong>Enable prompt caching</strong>
                      <p>Reduce repeated input token costs.</p>
                      <span>
                        Estimated savings: ${caching.savings.toFixed(2)}/mo
                        (illustrative)
                      </span>
                    </div>
                  </div>

                  <div className="recommendation">
                    <div className="recommendation-icon orange">▤</div>
                    <div>
                      <strong>Use batch processing</strong>
                      <p>Move eligible non-urgent workloads to batch.</p>
                      <span>
                        Estimated savings: ${batch.savings.toFixed(2)}/mo
                        (illustrative)
                      </span>
                    </div>
                  </div>
                </div>
              </section>
            </>
          ) : (
            <section className="panel other-page">
              <div className="other-icon">✧</div>
              <h2>{active}</h2>

              {active === "Models" && (
                <>
                  <p>Sample model catalogue and illustrative provider data.</p>
                  {providers.map((p) => (
                    <div className="other-row" key={p.name}>
                      <strong>{p.name}</strong>
                      <span>{p.model}</span>
                      <strong>{p.cost}</strong>
                    </div>
                  ))}
                </>
              )}

              {active === "Optimization" && (
                <div className="optimization-results">
                  <h2>AI Cost Optimization Strategies</h2>
                  <p>
                    Review estimated strategies for reducing your LLM spending.
                    Estimates use the current workload inputs and stated
                    assumptions.
                  </p>

                  <div className="stats-grid">
                    <div className="stat-card">
                      <span>Model downgrade</span>
                      <h3>Calculated</h3>
                      <p>Recommended model: {optimization.recommendedModel}</p>
                      <strong>
                        Estimated savings: ${optimization.monthlySavings.toFixed(2)}
                      </strong>
                    </div>

                    <div className="stat-card">
                      <span>Intelligent routing</span>
                      <h3>Estimate</h3>
                      <p>
                        Estimated routing savings: ${routing.savings.toFixed(2)} / month
                      </p>
                      <p>Uses the configured lower-cost model assumptions.</p>
                    </div>

                    <div className="stat-card">
                      <span>Prompt caching</span>
                      <h3>Estimate</h3>
                      <p>
                        Estimated savings: ${caching.savings.toFixed(2)} / month
                      </p>
                      <p>Illustrative estimate based on a 50% cache-hit rate.</p>
                    </div>

                    <div className="stat-card">
                      <span>Batch processing</span>
                      <h3>Estimate</h3>
                      <p>
                        Estimated savings: ${batch.savings.toFixed(2)} / month
                      </p>
                      <p>Assumes 50% of workload is batch eligible.</p>
                    </div>

                    <div className="stat-card">
                      <span>Committed capacity</span>
                      <h3>Ready for configuration</h3>
                      <p>
                        Compare eligible committed-use discounts against
                        regular on-demand pricing.
                      </p>
                    </div>
                  </div>

                  <div className="recommendation-card">
                    <h3>Current optimization result</h3>
                    <h2>${optimization.optimizedCost.toFixed(2)} / month</h2>
                    <p>
                      Model downgrade is included in this result. Routing,
                      caching and batch figures are separate estimates and
                      are not added to the savings total.
                    </p>
                  </div>
                </div>
              )}

              {active === "Cost Analysis" && (
                <div className="optimization-results">
                  <h3>Workload Optimization Results</h3>
                  <p>
                    Estimated results based on your workload and pricing
                    assumptions.
                  </p>

                  <div className="stats-grid">
                    <div className="stat-card">
                      <span>Current monthly cost</span>
                      <h2>${optimization.currentCost.toFixed(2)}</h2>
                    </div>
                    <div className="stat-card">
                      <span>Optimized monthly cost</span>
                      <h2>${optimization.optimizedCost.toFixed(2)}</h2>
                    </div>
                    <div className="stat-card">
                      <span>Monthly savings</span>
                      <h2>${optimization.monthlySavings.toFixed(2)}</h2>
                    </div>
                    <div className="stat-card">
                      <span>Savings percentage</span>
                      <h2>{optimization.savingsPercentage.toFixed(1)}%</h2>
                    </div>
                  </div>

                  <div className="recommendation-card">
                    <h3>Recommended AI Model</h3>
                    <h2>{optimization.recommendedModel}</h2>
                    <p>
                      This model has the lowest estimated cost among eligible
                      models for your selected quality tier.
                    </p>
                  </div>
                </div>
              )}

              {active === "Reports" && (
                <p>
                  Reports can currently be exported using the Export report
                  button. Historical report storage is not connected.
                </p>
              )}

              {active === "Settings" && (
                <p>
                  Workload and pricing assumptions can be changed using the
                  Add workload calculator on the Overview page.
                </p>
              )}

              {active === "Help Center" && (
                <p>
                  Enter your workload details in the calculator to estimate
                  current and optimized monthly costs.
                </p>
              )}
            </section>
          )}

          <footer className="footer">
            <span>© 2026 Meterline. Built for smarter AI spending.</span>
            <span>Privacy · Documentation · Support</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
