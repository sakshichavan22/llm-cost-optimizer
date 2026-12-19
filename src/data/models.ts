
export type ModelPricingRecord = {
  id: string;
  name: string;
  provider: string;
  tier: "flagship" | "mid-tier" | "small";
  inputPrice: number | null;
  outputPrice: number | null;
  cacheReadPrice: number | null;
  cacheWritePrice: number | null;
  batchDiscount: number | null;
  qualityTier: number;
  pricingSource: string;
  checkedAt: string | null;
};

export const modelCatalogue: ModelPricingRecord[] = [
  // OpenAI
  {
    id: "openai-flagship",
    name: "GPT-4o mini",
    provider: "OpenAI",
    tier: "flagship",
    inputPrice: 0.15, outputPrice: 0.60,
    cacheReadPrice: 0.075, cacheWritePrice: null,
    batchDiscount: null, qualityTier: 2,
    pricingSource: "https://openai.com/api/pricing/",
    checkedAt: null,
  },
  {
    id: "openai-mid",
    name: "GPT-4.1 mini",
    provider: "OpenAI",
    tier: "mid-tier",
    inputPrice: null, outputPrice: null,
    cacheReadPrice: null, cacheWritePrice: null,
    batchDiscount: null, qualityTier: 2,
    pricingSource: "https://openai.com/api/pricing/",
    checkedAt: null,
  },
  {
    id: "openai-small",
    name: "GPT-4.1 nano",
    provider: "OpenAI",
    tier: "small",
    inputPrice: null, outputPrice: null,
    cacheReadPrice: null, cacheWritePrice: null,
    batchDiscount: null, qualityTier: 1,
    pricingSource: "https://openai.com/api/pricing/",
    checkedAt: null,
  },

  // Anthropic
  {
    id: "anthropic-flagship",
    name: "Claude Opus",
    provider: "Anthropic",
    tier: "flagship",
    inputPrice: null, outputPrice: null,
    cacheReadPrice: null, cacheWritePrice: null,
    batchDiscount: null, qualityTier: 3,
    pricingSource: "https://www.anthropic.com/pricing",
    checkedAt: null,
  },
  {
    id: "anthropic-mid",
    name: "Claude Sonnet",
    provider: "Anthropic",
    tier: "mid-tier",
    inputPrice: 3.00, outputPrice: 15.00,
    cacheReadPrice: 0.30, cacheWritePrice: 3.75,
    batchDiscount: null, qualityTier: 2,
    pricingSource: "https://www.anthropic.com/pricing",
    checkedAt: "2026-12-19",
  },
  {
    id: "anthropic-small",
    name: "Claude Haiku",
    provider: "Anthropic",
    tier: "small",
    inputPrice: null, outputPrice: null,
    cacheReadPrice: null, cacheWritePrice: null,
    batchDiscount: null, qualityTier: 1,
    pricingSource: "https://www.anthropic.com/pricing",
    checkedAt: null,
  },

  // Google
  {
    id: "google-flagship",
    name: "Gemini Pro",
    provider: "Google",
    tier: "flagship",
    inputPrice: null, outputPrice: null,
    cacheReadPrice: null, cacheWritePrice: null,
    batchDiscount: null, qualityTier: 3,
    pricingSource: "https://ai.google.dev/gemini-api/docs/pricing",
    checkedAt: null,
  },
  {
    id: "google-mid",
    name: "Gemini Flash",
    provider: "Google",
    tier: "mid-tier",
    inputPrice: null, outputPrice: null,
    cacheReadPrice: null, cacheWritePrice: null,
    batchDiscount: null, qualityTier: 2,
    pricingSource: "https://ai.google.dev/gemini-api/docs/pricing",
    checkedAt: null,
  },
  {
    id: "google-small",
    name: "Gemini Flash-Lite",
    provider: "Google",
    tier: "small",
    inputPrice: 0.10, outputPrice: 0.40,
    cacheReadPrice: 0.01, cacheWritePrice: null,
    batchDiscount: null, qualityTier: 1,
    pricingSource: "https://ai.google.dev/gemini-api/docs/pricing",
    checkedAt: "2026-12-19",
  },

  // Mistral
  {
    id: "mistral-flagship",
    name: "Mistral Large",
    provider: "Mistral",
    tier: "flagship",
    inputPrice: null, outputPrice: null,
    cacheReadPrice: null, cacheWritePrice: null,
    batchDiscount: null, qualityTier: 3,
    pricingSource: "https://mistral.ai/pricing",
    checkedAt: null,
  },
  {
    id: "mistral-mid",
    name: "Mistral Medium",
    provider: "Mistral",
    tier: "mid-tier",
    inputPrice: null, outputPrice: null,
    cacheReadPrice: null, cacheWritePrice: null,
    batchDiscount: null, qualityTier: 2,
    pricingSource: "https://mistral.ai/pricing",
    checkedAt: null,
  },
  {
    id: "mistral-small",
    name: "Ministral",
    provider: "Mistral",
    tier: "small",
    inputPrice: null, outputPrice: null,
    cacheReadPrice: null, cacheWritePrice: null,
    batchDiscount: null, qualityTier: 1,
    pricingSource: "https://mistral.ai/pricing",
    checkedAt: null,
  },

  // DeepSeek
  {
    id: "deepseek-flagship",
    name: "DeepSeek Reasoner",
    provider: "DeepSeek",
    tier: "flagship",
    inputPrice: null, outputPrice: null,
    cacheReadPrice: null, cacheWritePrice: null,
    batchDiscount: null, qualityTier: 3,
    pricingSource: "https://api-docs.deepseek.com/quick_start/pricing",
    checkedAt: null,
  },
  {
    id: "deepseek-mid",
    name: "DeepSeek Chat",
    provider: "DeepSeek",
    tier: "mid-tier",
    inputPrice: null, outputPrice: null,
    cacheReadPrice: null, cacheWritePrice: null,
    batchDiscount: null, qualityTier: 2,
    pricingSource: "https://api-docs.deepseek.com/quick_start/pricing",
    checkedAt: null,
  },
  {
    id: "deepseek-small",
    name: "DeepSeek Small",
    provider: "DeepSeek",
    tier: "small",
    inputPrice: null, outputPrice: null,
    cacheReadPrice: null, cacheWritePrice: null,
    batchDiscount: null, qualityTier: 1,
    pricingSource: "https://api-docs.deepseek.com/quick_start/pricing",
    checkedAt: null,
  },
];

export const providers = [
  "OpenAI",
  "Anthropic",
  "Google",
  "Mistral",
  "DeepSeek",
] as const;
