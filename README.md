# Meterline — LLM Cost Optimizer

Meterline is a prototype web application for estimating Large Language Model (LLM) workload costs and exploring possible optimization strategies. Users can describe an AI workload in plain English, review structured information extracted using Google Gemini, and apply it to a cost calculator to explore potential savings.

**Live Demo:** https://llm-cost-optimizer-lake.vercel.app/

**GitHub Repository:** https://github.com/sakshichavan22/llm-cost-optimizer

**Demo Video:** [Watch Meterline Demo](https://drive.google.com/file/d/1scb1vL1IFjwXty4rALjymBfiL9NI-40J/view?usp=sharing)

---

## Screenshots

### 1. Dashboard Overview

![Meterline Dashboard](screenshots/dashboard.png)

### 2. Workload Analysis

![Meterline Workload Analysis](screenshots/workload-analysis.png)

### 3. Cost Optimization Results

![Meterline Optimization Results](screenshots/optimization-results.png)

---

## Implemented Functionality

- React and TypeScript dashboard.
- Workload cost calculation and input validation.
- Gemini-powered natural-language workload extraction through a Vercel serverless endpoint.
- Review and application of extracted workload information.
- Cost optimization estimates for model selection, routing, prompt caching, batch processing, and committed-capacity assumptions.
- Saved workloads using browser localStorage.
- Automated unit tests and ESLint.
- Production build verification.
- GitHub Actions CI integration.
- Vercel deployment.

The model catalogue and pricing inputs are configured examples, not a comprehensive live catalogue of every major provider. Cost and savings outputs are estimates based on configured prices and assumptions. They are not guaranteed savings or live billing data.

## Technology Stack

- **Frontend:** React, TypeScript, Vite, CSS
- **AI Integration:** Google Gemini API
- **Backend:** Vercel serverless functions
- **Hosting:** Vercel
- **Testing:** Vitest
- **Code Quality:** ESLint
- **Version Control:** Git and GitHub
- **CI/CD:** GitHub Actions

## Run Locally

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/sakshichavan22/llm-cost-optimizer.git
```

Move into the project directory:

```bash
cd llm-cost-optimizer
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### Environment Variables

The Gemini API key is configured server-side in Vercel using:

```text
GEMINI_API_KEY
```

Do not expose API keys in frontend code or commit secrets to GitHub.

## Quality Checks

Run the following commands:

```bash
npm run lint
npm test
npm run build
```

Verified on 21 December 2026:

- Vitest: 2 test files passed; 28 tests passed; 0 failed.
- Production build: TypeScript compilation and Vite build completed successfully.
- GitHub Actions CI: Workflow run #19 completed successfully for commit `7ab5744`.
- Vercel: Production deployment confirmed Ready.

These checks verify the project workflow. They do not replace end-to-end browser testing, accessibility testing, or independent pricing verification.

## Project Documentation

The repository includes the following documentation:

- `ARCHITECTURE.md` — System architecture, request flow, and limitations.
- `BUILD_LOG.md` — Development milestones and progress.
- `DEVELOPMENT_NOTES.md` — Additional development notes.
- `COST_MODEL.md` — Cost calculation assumptions and optimization formulas.
- `DECISIONS.md` — Technical decisions and trade-offs.
- `MODEL_TIERS.md` — Model quality-tier approach and limitations.
- `PRICING_SOURCES.md` — Pricing references and verification status.
- `PROMPTS.md` — Workload extraction prompts and schema.
- `TESTS.md` — Automated test coverage and instructions.
- `RETRO.md` — Project retrospective.
- `GTM.md` — Go-to-market planning.
- `UNIT_ECONOMICS.md` — Pricing, customer acquisition costs, and revenue-growth assumptions.
- `CUSTOMER_INTERVIEWS.md` — Customer interview plan; interviews are not claimed as completed.
- `LANDING_COPY.md` — Proposed landing-page copy.
- `METRICS.md` — Proposed product measurement plan.

## Known Limitations and Future Work

The current implementation does not include:

- A persistent database for leads, accounts, or reports. Saved workloads use browser localStorage.
- Transactional email or a functioning price-alert subscription workflow.
- Public shareable report URLs or historical report storage.
- A complete six-provider model catalogue with independently verified current pricing for every model.
- A production-grade distributed rate limiter and enforceable global $5/day Gemini spend cap.
- CSV import.
- Production-grade billing and subscription management.

Customer interviews have not yet been conducted. The customer research document contains a plan and questions, not completed interview findings.

## Deployment

The application is deployed on Vercel.

**Live Application:** https://llm-cost-optimizer-lake.vercel.app/

**Source Code:** https://github.com/sakshichavan22/llm-cost-optimizer