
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

function validateModel(model: ModelPricing) {
  if (!model.name?.trim()) {
    throw new Error("Model name is required.");
  }

  validateNonNegative("Input price", model.inputPrice);
  validateNonNegative("Output price", model.outputPrice);

  if (model.qualityTier !== undefined) {
    validateNonNegative("Quality tier", model.qualityTier);
  }

  if (model.cacheReadPrice !== undefined) {
    validateNonNegative("Cache read price", model.cacheReadPrice);
  }

  if (model.cacheWritePrice !== undefined) {
    validateNonNegative("Cache write price", model.cacheWritePrice);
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
  validateModel(model);

  return (
    requests *
    (inputTokens * model.inputPrice +
      outputTokens * model.outputPrice)
  ) / 1_000_000;
}

export function optimizeWorkload(input: WorkloadInput) {
  validateNonNegative("Monthly requests", input.monthlyRequests);
  validateNonNegative("Input tokens", input.inputTokens);
  validateNonNegative("Output tokens", input.outputTokens);
  validateNonNegative(
    "Minimum quality tier",
    input.minimumQualityTier
  );

  validateModel(input.currentModel);

  if (!Array.isArray(input.availableModels)) {
    throw new Error("Available models must be an array.");
  }

  const currentCost = calculateModelCost(
    input.monthlyRequests,
    input.inputTokens,
    input.outputTokens,
    input.currentModel
  );

  const currentMeetsQuality =
    (input.currentModel.qualityTier ?? 0) >=
    input.minimumQualityTier;

  const eligibleModels = input.availableModels.filter((model) => {
    validateModel(model);

    return (
      (model.qualityTier ?? 0) >= input.minimumQualityTier
    );
  });

  // Remove duplicate provider/model combinations.
  const uniqueModels = new Map<string, ModelPricing>();

  for (const model of eligibleModels) {
    const key = `${model.provider ?? ""}:${model.name}`;

    uniqueModels.set(key, model);
  }

  const candidates = Array.from(uniqueModels.values());

  if (currentMeetsQuality) {
    const currentKey =
      `${input.currentModel.provider ?? ""}:${input.currentModel.name}`;

    if (!uniqueModels.has(currentKey)) {
      candidates.push(input.currentModel);
    }
  }

  // No suitable model: keep the existing model.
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
      (recommended.qualityTier ?? 0) >=
      input.minimumQualityTier,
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
    {
      name: "Current",
      inputPrice,
      outputPrice,
    }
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
  cacheWritePrice = 0,
  cacheWriteRate = 0
) {
  validateNonNegative("Requests", monthlyRequests);
  validateNonNegative("Input tokens", inputTokens);
  validateNonNegative("Input price", inputPrice);
  validateRate("Cache hit rate", cacheHitRate);
  validateNonNegative("Cache read price", cacheReadPrice);
  validateNonNegative("Cache write price", cacheWritePrice);
  validateRate("Cache write rate", cacheWriteRate);

  const totalInputTokens = monthlyRequests * inputTokens;

  const originalInputCost =
    (totalInputTokens * inputPrice) / 1_000_000;

  const cachedTokens = totalInputTokens * cacheHitRate;
  const uncachedTokens = totalInputTokens * (1 - cacheHitRate);

  const cacheReadCost =
    (cachedTokens * cacheReadPrice) / 1_000_000;

  // Cache writes are calculated separately.
  // They should not automatically be charged on every cache hit.
  const cacheWriteTokens = totalInputTokens * cacheWriteRate;

  const cacheWriteCostTotal =
    (cacheWriteTokens * cacheWritePrice) / 1_000_000;

  const remainingInputCost =
    (uncachedTokens * inputPrice) / 1_000_000;

  const optimizedInputCost =
    cacheReadCost +
    cacheWriteCostTotal +
    remainingInputCost;

  return {
    originalInputCost,
    optimizedInputCost,
    cacheReadCost,
    cacheWriteCost: cacheWriteCostTotal,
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
    {
      name: "Current",
      inputPrice,
      outputPrice,
    }
  );

  const eligibleCost = originalCost * eligibleRate;
  const savings = eligibleCost * batchDiscount;

  return {
    originalCost,
    eligibleCost,
    savings,
    optimizedCost: originalCost - savings,
  };
}

export function calculateCommittedCapacitySavings(
  monthlyCost: number,
  discount: number,
  committedRate = 1
) {
  validateNonNegative("Monthly cost", monthlyCost);
  validateRate("Commitment discount", discount);
  validateRate("Committed capacity rate", committedRate);

  const committedCost = monthlyCost * committedRate;
  const savings = committedCost * discount;

  return {
    originalCost: monthlyCost,
    committedCost,
    savings,
    optimizedCost: monthlyCost - savings,
  };
}
