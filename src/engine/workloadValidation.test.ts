import { describe, it, expect } from "vitest";
import { validateWorkloadPlan } from "./workloadValidation";
import type { WorkloadPlan } from "../types/workload";

const validWorkload = {
  id: "1",
  name: "Customer support",
  taskType: "Chat" as const,
  monthlyRequests: 10000,
  inputTokens: 500,
  outputTokens: 200,
  minimumQualityTier: 2 as const,
  repeatedPrefixRate: 0.3,
  batchEligibleRate: 0.5,
  mustStayFrontier: false,
};

const makePlan = (
  workload: WorkloadPlan["workloads"][number] = validWorkload
): WorkloadPlan => ({
  workloads: [workload],
});

describe("validateWorkloadPlan", () => {
  it("accepts a valid workload", () => {
    expect(validateWorkloadPlan(makePlan()).valid).toBe(true);
  });

  it("rejects an empty workload list", () => {
    expect(validateWorkloadPlan({ workloads: [] }).valid).toBe(false);
  });

  it("rejects more than 20 workloads", () => {
    const workloads = Array.from({ length: 21 }, (_, i) => ({
      ...validWorkload,
      id: String(i),
    }));
    expect(validateWorkloadPlan({ workloads }).valid).toBe(false);
  });

  it("rejects a missing workload name", () => {
    expect(
      validateWorkloadPlan(makePlan({ ...validWorkload, name: " " })).valid
    ).toBe(false);
  });

  it("rejects negative monthly requests", () => {
    expect(
      validateWorkloadPlan(makePlan({ ...validWorkload, monthlyRequests: -1 })).valid
    ).toBe(false);
  });

  it("rejects negative input tokens", () => {
    expect(
      validateWorkloadPlan(makePlan({ ...validWorkload, inputTokens: -1 })).valid
    ).toBe(false);
  });

  it("rejects negative output tokens", () => {
    expect(
      validateWorkloadPlan(makePlan({ ...validWorkload, outputTokens: -1 })).valid
    ).toBe(false);
  });

  it("rejects repeated prefix rates above 1", () => {
    expect(
      validateWorkloadPlan(makePlan({ ...validWorkload, repeatedPrefixRate: 1.5 })).valid
    ).toBe(false);
  });

  it("rejects batch eligibility rates below 0", () => {
    expect(
      validateWorkloadPlan(makePlan({ ...validWorkload, batchEligibleRate: -0.1 })).valid
    ).toBe(false);
  });

  it("rejects invalid quality tiers", () => {
    expect(
      validateWorkloadPlan(
        makePlan({ ...validWorkload, minimumQualityTier: 4 as unknown as 1 | 2 | 3 })
      ).valid
    ).toBe(false);
  });
});