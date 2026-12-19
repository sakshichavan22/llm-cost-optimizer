
export type ModelPricing = {
  name: string;
  provider?: string;
  inputPrice: number;
  outputPrice: number;
  qualityTier?: number;
  cacheReadPrice?: number;
  cacheWritePrice?: number;
};

export type WorkloadInput = {
  monthlyRequests: number;
  inputTokens: number;
  outputTokens: number;
  currentModel: ModelPricing;
  availableModels: ModelPricing[];
  minimumQualityTier: number;
};

function validateNonNegative(name: string, value: number) {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`${name} must be a valid non-negative number.`);
  }
}

function validateRate(name: string, value: number) {
  if (!Number.isFinite(value) || value < 0 || value > 1) {
    throw new Error(`${name} must be between 0 and 1.`);
  }
}

export function calculateModelCost(
  requests: number,
  inputTokens: number,
  outputTokens: number,
  model: ModelPricing
) {
  validateNonNegative("Requests", requests);
  validateNonNegative("Input tokens", inputTokens);
  validateNonNegative("Output tokens", outputTokens);
  validateNonNegative("Input price", model.inputPrice);
  validateNonNegative("Output price", model.outputPrice);

  return (
    requests *
    (inputTokens * model.inputPrice +
      outputTokens * model.outputPrice)
  ) / 1_000_000;
}

export function optimizeWorkload(input: WorkloadInput) {
  validateNonNegative(
    "Minimum quality tier",
    input.minimumQualityTier
  );

  const currentCost = calculateModelCost(
    input.monthlyRequests,
    input.inputTokens,
    input.outputTokens,
    input.currentModel
  );

  const currentMeetsQuality =
    (input.currentModel.qualityTier ?? 0) >=
    input.minimumQualityTier;

  const eligibleModels = input.availableModels.filter(
    (model) =>
      (model.qualityTier ?? 0) >= input.minimumQualityTier
  );

  // Keep the current model as an option when it meets
  // the required quality level.
  const candidates = currentMeetsQuality
    ? [input.currentModel, ...eligibleModels]
    : eligibleModels;

  // If no model meets the quality requirement,
  // keep the current model and report that limitation.
  if (candidates.length === 0) {
    return {
      currentCost,
      optimizedCost: currentCost,
      monthlySavings: 0,
      savings: 0,
      savingsPercentage: 0,
      recommendedModel: input.currentModel.name,
      qualityRequirementMet: false,
    };
  }

  const recommended = candidates.reduce((best, model) => {
    const modelCost = calculateModelCost(
      input.monthlyRequests,
      input.inputTokens,
      input.outputTokens,
      model
    );

    const bestCost = calculateModelCost(
      input.monthlyRequests,
      input.inputTokens,
      input.outputTokens,
      best
    );

    return modelCost < bestCost ? model : best;
  });

  const optimizedCost = calculateModelCost(
    input.monthlyRequests,
    input.inputTokens,
    input.outputTokens,
    recommended
  );

  const monthlySavings = Math.max(
    0,
    currentCost - optimizedCost
  );

  return {
    currentCost,
    optimizedCost,
    monthlySavings,
    savings: monthlySavings,
    savingsPercentage:
      currentCost > 0
        ? (monthlySavings / currentCost) * 100
        : 0,
    recommendedModel: recommended.name,
    qualityRequirementMet:
      (recommended.qualityTier ?? 0) >= input.minimumQualityTier,
  };
}

export function calculateRoutingSavings(
  monthlyRequests: number,
  inputTokens: number,
  outputTokens: number,
  inputPrice: number,
  outputPrice: number,
  cheaperInputPrice: number,
  cheaperOutputPrice: number
) {
  const currentCost = calculateModelCost(
    monthlyRequests,
    inputTokens,
    outputTokens,
    { name: "Current", inputPrice, outputPrice }
  );

  const routedCost = calculateModelCost(
    monthlyRequests,
    inputTokens,
    outputTokens,
    {
      name: "Routed",
      inputPrice: cheaperInputPrice,
      outputPrice: cheaperOutputPrice,
    }
  );

  return {
    currentCost,
    routedCost,
    savings: Math.max(0, currentCost - routedCost),
  };
}

export function calculateCachingSavings(
  monthlyRequests: number,
  inputTokens: number,
  inputPrice: number,
  cacheHitRate: number,
  cacheReadPrice: number,
  cacheWritePrice = 0
) {
  validateNonNegative("Requests", monthlyRequests);
  validateNonNegative("Input tokens", inputTokens);
  validateNonNegative("Input price", inputPrice);
  validateRate("Cache hit rate", cacheHitRate);
  validateNonNegative("Cache read price", cacheReadPrice);
  validateNonNegative("Cache write price", cacheWritePrice);

  const originalInputCost =
    (monthlyRequests * inputTokens * inputPrice) / 1_000_000;

  const cachedTokens =
    monthlyRequests * inputTokens * cacheHitRate;

  const uncachedTokens =
    monthlyRequests * inputTokens * (1 - cacheHitRate);

  const cacheReadCost =
    (cachedTokens * cacheReadPrice) / 1_000_000;

  const cacheWriteCost =
    (cachedTokens * cacheWritePrice) / 1_000_000;

  const remainingInputCost =
    (uncachedTokens * inputPrice) / 1_000_000;

  const optimizedInputCost =
    cacheReadCost + cacheWriteCost + remainingInputCost;

  return {
    originalInputCost,
    optimizedInputCost,
    savings: Math.max(
      0,
      originalInputCost - optimizedInputCost
    ),
  };
}

export function calculateBatchSavings(
  monthlyRequests: number,
  inputTokens: number,
  outputTokens: number,
  inputPrice: number,
  outputPrice: number,
  batchDiscount: number,
  eligibleRate = 0.5
) {
  validateRate("Batch discount", batchDiscount);
  validateRate("Batch eligible rate", eligibleRate);

  const originalCost = calculateModelCost(
    monthlyRequests,
    inputTokens,
    outputTokens,
    { name: "Current", inputPrice, outputPrice }
  );

  const eligibleCost = originalCost * eligibleRate;
  const savings = eligibleCost * batchDiscount;

  return {
    originalCost,
    savings,
    optimizedCost: originalCost - savings,
  };
}

export function calculateCommittedCapacitySavings(
  monthlyCost: number,
  discount: number
) {
  validateNonNegative("Monthly cost", monthlyCost);
  validateRate("Commitment discount", discount);

  const savings = monthlyCost * discount;

  return {
    originalCost: monthlyCost,
    savings,
    optimizedCost: monthlyCost - savings,
  };
}
