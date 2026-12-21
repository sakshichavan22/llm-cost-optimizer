
import { describe, it, expect } from "vitest";
import {
  calculateModelCost,
  optimizeWorkload,
  calculateRoutingSavings,
  calculateCachingSavings,
  calculateBatchSavings,
  calculateCommittedCapacitySavings,
} from "./costOptimizer";

describe("Cost optimizer engine", () => {
  it("calculates model cost correctly", () => {
    expect(
      calculateModelCost(1000, 1000, 500, {
        name: "Test Model",
        inputPrice: 2,
        outputPrice: 8,
      })
    ).toBe(6);
  });

  it("returns zero when there are no requests", () => {
    expect(
      calculateModelCost(0, 1000, 500, {
        name: "Test Model",
        inputPrice: 2,
        outputPrice: 8,
      })
    ).toBe(0);
  });

  it("rejects negative request values", () => {
    expect(() =>
      calculateModelCost(-1, 1000, 500, {
        name: "Test Model",
        inputPrice: 2,
        outputPrice: 8,
      })
    ).toThrow();
  });

  it("rejects invalid model prices", () => {
    expect(() =>
      calculateModelCost(100, 1000, 500, {
        name: "Invalid Model",
        inputPrice: -2,
        outputPrice: 8,
      })
    ).toThrow();
  });

  it("selects the cheapest model meeting quality requirements", () => {
    const result = optimizeWorkload({
      monthlyRequests: 1000,
      inputTokens: 1000,
      outputTokens: 500,
      currentModel: {
        name: "Expensive Model",
        inputPrice: 10,
        outputPrice: 20,
        qualityTier: 3,
      },
      availableModels: [
        {
          name: "Cheap Model",
          inputPrice: 1,
          outputPrice: 2,
          qualityTier: 2,
        },
        {
          name: "Premium Model",
          inputPrice: 5,
          outputPrice: 10,
          qualityTier: 3,
        },
      ],
      minimumQualityTier: 2,
    });

    expect(result.recommendedModel).toBe("Cheap Model");
    expect(result.monthlySavings).toBeGreaterThan(0);
    expect(result.qualityRequirementMet).toBe(true);
  });

  it("does not recommend a model below the quality requirement", () => {
    const result = optimizeWorkload({
      monthlyRequests: 1000,
      inputTokens: 1000,
      outputTokens: 500,
      currentModel: {
        name: "Current Model",
        inputPrice: 2,
        outputPrice: 8,
        qualityTier: 1,
      },
      availableModels: [
        {
          name: "Low Quality",
          inputPrice: 0.1,
          outputPrice: 0.2,
          qualityTier: 1,
        },
      ],
      minimumQualityTier: 3,
    });

    expect(result.recommendedModel).toBe("Current Model");
    expect(result.qualityRequirementMet).toBe(false);
    expect(result.monthlySavings).toBe(0);
  });

  it("keeps the current model when it is the cheapest eligible option", () => {
    const result = optimizeWorkload({
      monthlyRequests: 100,
      inputTokens: 1000,
      outputTokens: 500,
      currentModel: {
        name: "Current Model",
        inputPrice: 1,
        outputPrice: 2,
        qualityTier: 3,
      },
      availableModels: [
        {
          name: "More Expensive",
          inputPrice: 5,
          outputPrice: 10,
          qualityTier: 3,
        },
      ],
      minimumQualityTier: 3,
    });

    expect(result.recommendedModel).toBe("Current Model");
    expect(result.monthlySavings).toBe(0);
  });

  it("calculates routing savings", () => {
    const result = calculateRoutingSavings(
      1000, 1000, 500, 10, 20, 5, 10
    );

    expect(result.savings).toBeGreaterThan(0);
    expect(result.routedCost).toBeLessThan(result.currentCost);
  });

  it("does not report negative routing savings", () => {
    const result = calculateRoutingSavings(
      1000, 1000, 500, 2, 4, 5, 10
    );

    expect(result.savings).toBe(0);
  });

  it("calculates caching savings", () => {
    const result = calculateCachingSavings(
      100, 1000, 2, 0.5, 0.2, 0.1
    );

    expect(result.savings).toBeGreaterThan(0);
    expect(result.optimizedInputCost).toBeLessThan(
      result.originalInputCost
    );
  });

  it("calculates cache writes separately", () => {
    const result = calculateCachingSavings(
      100, 1000, 2, 0.5, 0.2, 0.1, 0.2
    );

    expect(result.cacheReadCost).toBe(0.01);
    expect(result.cacheWriteCost).toBe(0.002);
    expect(result.optimizedInputCost).toBeCloseTo(0.112);
  });

  it("calculates batch savings only for eligible requests", () => {
    const result = calculateBatchSavings(
      1000, 1000, 500, 2, 8, 0.5, 0.4
    );

    expect(result.savings).toBeGreaterThan(0);
    expect(result.optimizedCost).toBeLessThan(result.originalCost);
    expect(result.eligibleCost).toBe(result.originalCost * 0.4);
  });

  it("rejects an invalid batch discount", () => {
    expect(() =>
      calculateBatchSavings(100, 1000, 500, 2, 8, 1.5)
    ).toThrow();
  });

  it("calculates committed capacity savings", () => {
    const result = calculateCommittedCapacitySavings(100, 0.2);

    expect(result.savings).toBe(20);
    expect(result.optimizedCost).toBe(80);
  });

  it("calculates savings for only the committed portion", () => {
    const result = calculateCommittedCapacitySavings(
      100, 0.2, 0.5
    );

    expect(result.committedCost).toBe(50);
    expect(result.savings).toBe(10);
    expect(result.optimizedCost).toBe(90);
  });

  it("rejects invalid commitment rates", () => {
    expect(() =>
      calculateCommittedCapacitySavings(100, 0.2, 1.5)
    ).toThrow();
  });

  it("rejects an invalid caching hit rate", () => {
    expect(() =>
      calculateCachingSavings(100, 1000, 2, 1.5, 0.2)
    ).toThrow();
  });

  it("rejects negative minimum quality tiers", () => {
    expect(() =>
      optimizeWorkload({
        monthlyRequests: 100,
        inputTokens: 1000,
        outputTokens: 500,
        currentModel: {
          name: "Current",
          inputPrice: 1,
          outputPrice: 2,
          qualityTier: 2,
        },
        availableModels: [],
        minimumQualityTier: -1,
      })
    ).toThrow();
  });
});
  it("does not add independent optimization savings to model savings", () => {
    const result = optimizeWorkload({
      monthlyRequests: 1000,
      inputTokens: 1000,
      outputTokens: 500,
      currentModel: {
        name: "Expensive Model",
        inputPrice: 10,
        outputPrice: 20,
        qualityTier: 3,
      },
      availableModels: [
        {
          name: "Cheaper Model",
          inputPrice: 5,
          outputPrice: 10,
          qualityTier: 3,
        },
      ],
      minimumQualityTier: 3,
    });

    expect(result.currentCost).toBe(20);
    expect(result.optimizedCost).toBe(10);
    expect(result.monthlySavings).toBe(10);
  });