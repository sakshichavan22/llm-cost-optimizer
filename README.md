# Meterline — LLM Cost Optimizer

A React and TypeScript application designed to help teams understand and explore ways to reduce Large Language Model (LLM) API costs.

## Project Overview

Meterline is a cost optimization dashboard that helps users explore model pricing, estimate workload expenses, and understand potential cost-saving strategies.

## Current Features

- Dashboard for viewing LLM cost information.
- Model and provider overview.
- Workload cost calculator.
- Model optimization calculations.
- Routing, caching, and batch savings calculations.
- Workload input validation.
- Automated validation tests using Vitest.

## Technology Stack

- React
- TypeScript
- Vite
- HTML and CSS
- Vitest

## Installation and Setup

Clone the repository:

```bash
git clone https://github.com/sakshichavan22/llm-cost-optimizerL
```

Navigate into the project:

```bash
cd llm-cost-optimizer
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Testing

Run automated tests:

```bash
npm test
```

Build the project:

```bash
npm run build
```

## Project Structure

```text
llm-cost-optimizer/
├── src/
│   ├── data/
│   │   └── models.ts
│   ├── engine/
│   │   ├── costOptimizer.ts
│   │   ├── workloadValidation.ts
│   │   └── workloadValidation.test.ts
│   ├── types/
│   │   └── workload.ts
│   ├── App.tsx
│   └── App.css
├── package.json
└── README.md
```

## Development Status

This project is under development. Pricing verification, additional optimization workflows, deployment, and remaining assignment documentation must be completed and validated before production use.