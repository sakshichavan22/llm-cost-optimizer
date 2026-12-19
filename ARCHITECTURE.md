# Architecture — Meterline LLM Cost Optimizer

## 1. Overview

Meterline is a frontend application designed to help users understand LLM API costs and explore possible cost optimization strategies.

The application is built using React, TypeScript, and Vite.

## 2. Application Structure

The application is divided into the following layers:

- **Presentation Layer:** React components display the dashboard, model information, and cost calculator.
- **Data Layer:** The model catalogue stores model names, providers, pricing fields, and source references.
- **Business Logic Layer:** The cost optimization engine performs cost and savings calculations.
- **Validation Layer:** Workload validation checks user inputs before processing.

## 3. Technology Choices

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Type safety |
| Vite | Development and build |
| Vitest | Automated testing |
| CSS | Dashboard styling |

## 4. Cost Calculation

The basic model cost formula is:

Total Cost = ((Input Tokens × Input Price) + (Output Tokens × Output Price)) × Monthly Requests / 1,000,000

Prices are expected to be expressed per million tokens.

## 5. Optimization Strategies

The cost engine includes calculations for:

- Model optimization based on quality tier.
- Model routing.
- Prompt caching.
- Batch processing.
- Committed capacity discounts.

These strategies must be validated against actual provider pricing and workload eligibility before production use.

## 6. Validation

The workload validation module checks:

- Workload names.
- Monthly request counts.
- Input and output token counts.
- Repeated prefix rates.
- Batch eligibility rates.
- Quality tier selection.

Vitest is used to test validation behavior.

## 7. Current Limitations

- Provider pricing data requires verification against official sources.
- The current application is primarily frontend-based.
- Production API integration and server-side security controls are not yet implemented.
- Deployment and production monitoring remain to be completed.

## 8. Future Improvements

- Backend API integration.
- Secure user authentication.
- Live provider pricing updates.
- Production workload analytics.
- Rate limiting and spending controls.
- Automated deployment and monitoring.