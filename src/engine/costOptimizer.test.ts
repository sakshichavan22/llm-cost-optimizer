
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
    const cost = calculateModelCost(1000, 1000, 500, {
      name: "Test Model",
      inputPrice: 2,
      outputPrice: 8,
    });

    expect(cost).toBe(6);
  });

  it("returns zero when there are no requests", () => {
    const cost = calculateModelCost(0, 1000, 500, {
      name: "Test Model",
      inputPrice: 2,
      outputPrice: 8,
    });

    expect(cost).toBe(0);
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

  it("selects the cheapest model that meets the quality requirement", () => {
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

  it("calculates routing savings", () => {
    const result = calculateRoutingSavings(
      1000, 1000, 500, 10, 20, 5, 10
    );

    expect(result.savings).toBeGreaterThan(0);
    expect(result.routedCost).toBeLessThan(result.currentCost);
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

  it("calculates batch savings for eligible requests", () => {
    const result = calculateBatchSavings(
      1000, 1000, 500, 2, 8, 0.5, 0.4
    );

    expect(result.savings).toBeGreaterThan(0);
    expect(result.optimizedCost).toBeLessThan(result.originalCost);
  });

  it("calculates committed capacity savings", () => {
    const result = calculateCommittedCapacitySavings(100, 0.2);

    expect(result.savings).toBe(20);
    expect(result.optimizedCost).toBe(80);
  });

  it("rejects an invalid batch discount", () => {
    expect(() =>
      calculateBatchSavings(100, 1000, 500, 2, 8, 1.5)
    ).toThrow();
  });

  it("rejects an invalid caching hit rate", () => {
    expect(() =>
      calculateCachingSavings(100, 1000, 2, 1.5, 0.2)
    ).toThrow();
  });
});
