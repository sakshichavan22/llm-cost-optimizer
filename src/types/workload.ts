
export type TaskType =
  | "Chat"
  | "Code"
  | "Summarization"
  | "Classification"
  | "Data Extraction";

export type WorkloadLine = {
  id: string;
  name: string;
  taskType: TaskType;
  monthlyRequests: number;
  inputTokens: number;
  outputTokens: number;
  minimumQualityTier: 1 | 2 | 3;
  repeatedPrefixRate: number;
  batchEligibleRate: number;
  mustStayFrontier: boolean;
};

export type WorkloadPlan = {
  workloads: WorkloadLine[];
};
