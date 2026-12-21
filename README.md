# Meterline — LLM Cost Optimizer

Meterline is an LLM cost optimization prototype built with React and TypeScript. It helps developers and businesses estimate AI API spending, compare model choices, and explore potential savings through model routing, prompt caching, and batch processing.

**Target users:** Startups, developers, and businesses using LLM APIs.

**Live Demo:** https://llm-cost-optimizer-lake.vercel.app/

**GitHub Repository:** https://github.com/sakshichavan22/llm-cost-optimizer

## Features

- LLM cost overview dashboard.
- Six model provider categories.
- Workload cost calculator.
- Gemini-powered natural-language workload analysis.
- Structured workload extraction and validation.
- Manual workload application and editing.
- Model downgrade recommendations.
- Intelligent routing estimates.
- Prompt caching estimates.
- Batch processing estimates.
- Committed capacity configuration overview.
- Cost analysis and report export.
- Automated unit tests.

## Technology Stack

- React
- TypeScript
- Vite
- HTML and CSS
- Vitest
- Google Gemini API
- Vercel

## Screenshots

### 1. Dashboard
![Meterline Dashboard](screenshots/01-dashboard.png)

### 2. Optimization Strategies
![Meterline Optimization](screenshots/02-optimization.png)

### 3. Cost Analysis
![Meterline Cost Analysis](screenshots/03-cost-analysis.png)

## Getting Started

Clone the repository:

```bash
git clone https://github.com/sakshichavan22/llm-cost-optimizer.git
```

Navigate to the project:

```bash
cd llm-cost-optimizer
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

## Environment Variables

The Gemini API key is configured as a server-side environment variable in Vercel.

Required variable:

- `GEMINI_API_KEY` — Google Gemini API key.

Never commit API keys or other secrets to GitHub.

For local API development, use the deployment platform's local development workflow and configure the key locally.

## Testing

Run automated tests:

```bash
npm test
```

Run lint:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

Latest verified result: 20 automated tests passed, production build successful, and GitHub Actions CI completed successfully.

## Architecture and Documentation

- `ARCHITECTURE.md` — Application architecture and data flow.
- `BUILD_LOG.md` — Development log.
- `DECISIONS.md` — Technical decisions.
- `PRICING_SOURCES.md` — Pricing references.
- `MODEL_TIERS.md` — Model comparison and tiers.
- `PROMPTS.md` — Gemini prompt documentation.
- `TESTS.md` — Automated testing.
- `RETRO.md` — Project retrospective.
- `GTM.md` — Go-to-market strategy.
- `UNIT_ECONOMICS.md` — Business assumptions.
- `CUSTOMER_CONVERSATIONS.md` — Customer research status.
- `LANDING_COPY.md` — Landing page copy.
- `METRICS.md` — Product metrics.

## Current Limitations

Meterline is a prototype and its cost calculations are estimates based on configured pricing and assumptions. They are not guaranteed real-world savings.

The project currently does not provide production-grade persistent lead storage, transactional email, public shareable report URLs, or historical report storage.

Rate limiting and daily API usage protection require further production hardening.

Customer interviews have not yet been conducted. No customer interview findings are claimed.

## Future Improvements

- Add persistent backend storage for leads and reports.
- Implement transactional email and price alerts.
- Add public shareable reports.
- Expand and regularly verify model pricing data.
- Improve API usage monitoring and protection.
- Conduct customer interviews and incorporate feedback.

## Deployment

The application is deployed using Vercel:

https://llm-cost-optimizer-lake.vercel.app/

## Demo Video

A recorded demonstration video link is not included yet.
