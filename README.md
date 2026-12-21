# Meterline — LLM Cost Optimizer

Meterline is a prototype web application for estimating LLM workload costs and exploring possible optimization strategies. Users can describe a workload in plain English; a server-side Gemini API endpoint extracts structured workload fields for review before the user applies them to the calculator.

**Live demo:** https://llm-cost-optimizer-lake.vercel.app/  
**GitHub:** https://github.com/sakshichavan22/llm-cost-optimizer

## Implemented functionality

- React and TypeScript dashboard.
- Workload cost calculation and input validation.
- Gemini-powered natural-language workload extraction through a Vercel serverless endpoint.
- User review and explicit application of extracted workload details.
- Cost-optimization estimates for model selection/routing, prompt caching, batch processing, and committed-capacity assumptions.
- Saved workloads in browser localStorage.
- Automated unit tests, ESLint, and production build.
- GitHub Actions CI and Vercel deployment.

The model catalogue and pricing inputs are configured examples, not a comprehensive live catalogue of every major provider. Cost and savings outputs are estimates based on those inputs and assumptions; they are not guaranteed savings or live billing data.

## Technology

- React, TypeScript, Vite, CSS
- Google Gemini API
- Vercel serverless functions and hosting
- Vitest and ESLint
- GitHub and GitHub Actions

## Run locally

```bash
git clone https://github.com/sakshichavan22/llm-cost-optimizer.git
cd llm-cost-optimizer
npm install
npm run dev
```

The Gemini API key is configured server-side in Vercel as `GEMINI_API_KEY`. Do not put secrets in frontend code or commit them to Git.

## Quality checks

Run:

```bash
npm run lint
npm test
npm run build
```

Verified on 21 December 2026:
- Vitest: 2 test files passed; 28 tests passed; 0 failed.
- Production build: TypeScript compilation and Vite build completed successfully.
- GitHub Actions CI: commit `7ab5744` completed successfully (workflow run #19).
- Vercel: user confirmed the latest production deployment was Ready.

These checks verify lint, unit tests, and build in the project workflow. They do not replace end-to-end browser testing, accessibility testing, or independent pricing verification.

## Documentation

- `ARCHITECTURE.md` — system structure, request flow, and limitations.
- `BUILD_LOG.md` — development milestones and verified checks.
- `COST_MODEL.md` — cost calculation assumptions and optimization formulas.
- `DECISIONS.md` — technical decisions.
- `MODEL_TIERS.md` — quality-tier approach and limitations.
- `MODEL_COMPARISON.md` — model catalogue comparison.
- `PRICING_SOURCES.md` — pricing references and verification status.
- `PROMPTS.md` — workload extraction prompt and schema intent.
- `PROMPT_GUIDELINES.md` — prompt design and validation rules.
- `TESTS.md` — automated test coverage and results.
- `RETRO.md` — project retrospective.
- `GTM.md` and `GO_TO_MARKET.md` — go-to-market planning.
- `UNIT_ECONOMICS.md` — proposed business model assumptions.
- `CUSTOMER_INTERVIEWS.md` — interview plan; interviews are not claimed as completed.
- `LANDING_COPY.md` — proposed landing-page copy.
- `METRICS.md` — proposed product measurement plan.

## Known limitations and future work

The current implementation does not include:
- A persistent database for leads, accounts, or reports. Saved workloads use browser localStorage on the current browser.
- Transactional email or a functioning price-alert subscription workflow.
- Public shareable report URLs or historical report storage.
- A complete six-provider model catalogue with independently verified current pricing for every model.
- A production-grade distributed rate limiter and enforceable global $5/day Gemini spend cap.
- CSV import.

Customer interviews have not been conducted; the customer research document contains a plan and questions, not findings. A demo video is not currently linked.

## Deployment

The application is deployed on Vercel: https://llm-cost-optimizer-lake.vercel.app/

