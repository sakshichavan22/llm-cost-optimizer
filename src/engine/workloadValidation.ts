import type { WorkloadPlan, WorkloadLine } from "../types/workload";

export function validateWorkloadPlan(
  plan: WorkloadPlan
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!plan || !Array.isArray(plan.workloads)) {
    return { valid: false, errors: ["Workloads must be a list."] };
  }

  if (plan.workloads.length === 0) {
    errors.push("Add at least one workload.");
  }

  if (plan.workloads.length > 20) {
    errors.push("You can add a maximum of 20 workloads.");
  }

  plan.workloads.forEach((workload: WorkloadLine, index: number) => {
    const label = `Workload ${index + 1}`;

    if (!workload.name?.trim()) errors.push(`${label}: name is required.`);

    if (!Number.isFinite(workload.monthlyRequests) || workload.monthlyRequests < 0)
      errors.push(`${label}: monthly requests must be zero or more.`);

    if (!Number.isFinite(workload.inputTokens) || workload.inputTokens < 0)
      errors.push(`${label}: input tokens must be zero or more.`);

    if (!Number.isFinite(workload.outputTokens) || workload.outputTokens < 0)
      errors.push(`${label}: output tokens must be zero or more.`);

    if (
      !Number.isFinite(workload.repeatedPrefixRate) ||
      workload.repeatedPrefixRate < 0 ||
      workload.repeatedPrefixRate > 1
    ) {
      errors.push(`${label}: repeated prefix rate must be between 0 and 1.`);
    }

    if (
      !Number.isFinite(workload.batchEligibleRate) ||
      workload.batchEligibleRate < 0 ||
      workload.batchEligibleRate > 1
    ) {
      errors.push(`${label}: batch eligible rate must be between 0 and 1.`);
    }

    if (![1, 2, 3].includes(workload.minimumQualityTier))
      errors.push(`${label}: choose a valid quality tier.`);
  });

  return { valid: errors.length === 0, errors };
}