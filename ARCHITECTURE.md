
# Architecture — Meterline LLM Cost Optimizer

## 1. Overview

Meterline is a React and TypeScript application that helps developers and businesses estimate LLM API spending and explore cost optimization strategies.

The application includes a dashboard, workload calculator, optimization engine, and Gemini-powered natural-language workload intake.

Live application: https://llm-cost-optimizer-lake.vercel.app/

## 2. System Architecture

```text
User
 |
 v
React + TypeScript Frontend
 |
 |-- Dashboard
 |-- Workload Input
 |-- Gemini Analysis Interface
 |-- Cost Calculator
 |-- Optimization Results
 |
 v
Vercel Serverless API
 |
 |-- Input Validation
 |-- Request Limits
 |-- Gemini API Integration
 |
 v
Google Gemini API

Frontend Workload Data
 |
 v
Cost Optimization Engine
 |
 |-- Model Selection
 |-- Routing Estimates
 |-- Prompt Caching Estimates
 |-- Batch Processing Estimates
 |-- Capacity Discount Estimates
 |
 v
Cost and Savings Results
```

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Type safety |
| Vite | Development and production build |
| CSS | Dashboard styling |
| Vitest | Automated testing |
| Google Gemini API | Natural-language workload extraction |
| Vercel | Application deployment and serverless API |
| GitHub Actions | Continuous integration |

## 4. Application Layers

### Presentation Layer

React components display the dashboard, workload information, model catalogue, calculator, and optimization results.

### API Layer

The Vercel serverless endpoint receives workload descriptions, validates requests, communicates with Gemini, and returns structured workload information.

### Validation Layer

The workload validation module checks extracted and manually entered workload fields before they are used by the application.

### Business Logic Layer

The cost optimization engine calculates estimated costs and savings using configured model pricing and workload assumptions.

### Data Layer

The application uses configured model information, pricing values, and workload inputs. Persistent report and lead storage are not currently implemented.

## 5. Gemini Workload Processing

1. User enters a plain-English description of an AI workload.
2. Frontend sends the description to the serverless API.
3. API validates the input and applies request limits.
4. Gemini processes the description and returns structured JSON.
5. The API validates the returned workload fields.
6. Frontend displays extracted workload details.
7. User reviews and explicitly applies the selected workload.
8. The calculator uses the applied workload for cost estimates.

The Gemini API key is stored server-side as an environment variable and is not intended to be exposed in frontend code.

## 6. Cost Calculation

The basic token cost formula is:

Total Cost = ((Input Tokens × Input Price) + (Output Tokens × Output Price)) × Monthly Requests / 1,000,000

Prices are expressed per million tokens.

The optimization engine evaluates model selection, routing, caching, batching, and committed capacity assumptions. Results are estimates rather than guaranteed savings.

## 7. Testing and Deployment

- Vitest runs automated unit tests.
- ESLint checks code quality.
- TypeScript checks and Vite production build run through `npm run build`.
- GitHub Actions runs lint, tests, and production build on pushes and pull requests targeting master.
- Vercel hosts the deployed application and serverless API.

## 8. Security and Cost Controls

- Gemini credentials are configured as server-side environment variables.
- Workload input validation is performed before processing.
- API request limits are implemented.
- Production-grade distributed rate limiting and a hard global $5/day Gemini spending cap still require implementation.

## 9. Current Limitations

- Model prices and savings depend on configured assumptions.
- Persistent lead storage and transactional email are not implemented.
- Public shareable reports and historical report storage are not implemented.
- Production-grade global API spending controls require further work.
- The application is a prototype and requires further production validation.

## 10. Scaling to 10,000 Reports Per Day

A production version could use:

- Vercel serverless functions for API requests.
- A persistent database such as PostgreSQL for reports and leads.
- Redis or an equivalent shared store for distributed rate limiting.
- Background queues for asynchronous report processing.
- Cached model pricing data to reduce repeated lookups.
- Monitoring and usage budgets to control API costs.

These are proposed scaling improvements, not currently implemented features.
