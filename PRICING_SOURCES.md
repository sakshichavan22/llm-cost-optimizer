# LLM Provider Pricing Sources

## Purpose

This document tracks official pricing references for the models listed in the Meterline model catalogue.

## Official Sources

| Provider | Official Pricing Reference |
|---|---|
| OpenAI | https://openai.com/api/pricing/ |
| Anthropic | https://www.anthropic.com/pricing |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing |
| Mistral | https://mistral.ai/pricing |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing |
### Verified Model Pricing

**OpenAI — GPT-4o mini**

- Exact model: `gpt-4o-mini-2024-07-18`
- Input: $0.15 per 1 million tokens.
- Cached input: $0.075 per 1 million tokens.
- Output: $0.60 per 1 million tokens.
- Source: https://platform.openai.com/docs/models/gpt-4o-mini
- Verification date: 19 December 2026.
- Status: Verified from official documentation; model marked deprecated.

**Google — Gemini 2.5 Flash-Lite**

- Exact model: `gemini-2.5-flash-lite`
- Input: $0.10 per 1 million tokens (text/image/video).
- Output: $0.40 per 1 million tokens.
- Context caching: $0.01 per 1 million tokens (text/image/video), plus storage charges.
- Source: https://ai.google.dev/gemini-api/docs/pricing
- Verification date: 19 December 2026.
- Pricing tier: Standard, paid tier.
- Status: Verified from official documentation.

**Anthropic — Claude Sonnet 4.6**

- Exact model: `claude-sonnet-4-6`
- Input: $3.00 per 1 million tokens.
- Output: $15.00 per 1 million tokens.
- Cache write (5 minutes): $3.75 per 1 million tokens.
- Cache write (1 hour): $6.00 per 1 million tokens.
- Cache read: $0.30 per 1 million tokens.
- Source: https://docs.anthropic.com/en/docs/about-claude/pricing
- Verification date: 19 December 2026.
- Status: Verified from official documentation.

## Verification Status

Pricing values in the current model catalogue are not yet verified.

- Input token prices: Pending verification.
- Output token prices: Pending verification.
- Cache read/write prices: Pending verification.
- Batch discounts: Pending verification.
- Last checked date: Not yet verified.

## Verification Status

- OpenAI GPT-4o mini: Input $0.15, cached input $0.075, output $0.60 per 1M tokens. Verified.
- Google Gemini 2.5 Flash-Lite: Input $0.10, output $0.40, context caching $0.01 per 1M tokens. Verified.
- Anthropic Claude Sonnet 4.6: Input $3.00, output $15.00, cache read $0.30, cache writes $3.75 (5-minute) and $6.00 (1-hour) per 1M tokens. Verified.
- Batch pricing: Not included in the verified model comparisons.
- Last checked date: 19 December 2026.

## Pricing Policy

1. Use official provider documentation as the primary source.
2. Record prices per million tokens.
3. Record separate input and output prices.
4. Verify caching and batch pricing independently.
5. Do not use estimated or invented prices as official values.
6. Update the model catalogue only after verification.

## Limitation

The current catalogue contains model entries with null pricing values. Accurate cost comparisons require verified pricing before production use.