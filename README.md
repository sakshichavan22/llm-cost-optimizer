# Meterline — LLM Cost Optimizer

Meterline is a React and TypeScript prototype that helps users estimate LLM API spending and explore potential cost optimization strategies.

**Live Demo:** https://llm-cost-optimizer-lake.vercel.app/

**GitHub Repository:** https://github.com/sakshichavan22/llm-cost-optimizer

## Features Implemented

- LLM cost overview dashboard.
- Six model provider categories.
- Workload cost calculator.
- Model downgrade recommendations.
- Intelligent routing estimates.
- Prompt caching estimates.
- Batch processing estimates.
- Committed capacity configuration overview.
- Cost analysis and report export.
- Workload input validation.
- Automated unit tests.

## Technology Stack

- React
- TypeScript
- Vite
- HTML and CSS
- Vitest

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

Start the application:

```bash
npm run dev
```

## Testing

Run tests:

```bash
npm test
```

Create a production build:

```bash
npm run build
```

Latest verified result: 20 automated tests passed and production build successful.

## Architecture and Documentation

- ARCHITECTURE.md — Application architecture.
- BUILD_LOG.md — Development log.
- DECISIONS.md — Technical decisions.
- PRICING_SOURCES.md — Pricing references.
- MODEL_TIERS.md — Model comparison and tiers.
- PROMPTS.md — Prompt documentation.
- TESTS.md — Automated testing.
- RETRO.md — Project retrospective.
- GTM.md — Go-to-market strategy.
- UNIT_ECONOMICS.md — Business assumptions.
- CUSTOMER_CONVERSATIONS.md — Customer research status.
- LANDING_COPY.md — Landing page copy.
- METRICS.md — Product metrics.

## Current Limitations

This submission is a frontend prototype. It does not currently include a production backend, AI-powered natural-language workload intake, persistent lead storage, transactional email, public shareable reports, or historical report storage.

Savings figures are estimates based on configured assumptions and should not be interpreted as guaranteed real-world savings. Customer interviews have not yet been conducted.

## Future Improvements

- Add secure server-side AI integration.
- Implement backend lead capture and storage.
- Add shareable reports and historical report persistence.
- Improve pricing data coverage and validation.
- Conduct customer interviews and incorporate feedback.

## Deployment

The application is deployed using Vercel:

https://llm-cost-optimizer-lake.vercel.app/
## Application Screenshots

### 1. Dashboard
![Meterline Dashboard](screenshots/01-dashboard.png)

### 2. Optimization Strategies
![Meterline Optimization](screenshots/02-optimization.png)

### 3. Cost Analysis
![Meterline Cost Analysis](screenshots/03-cost-analysis.png)