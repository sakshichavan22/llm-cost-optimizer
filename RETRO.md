# Project Retrospective — Meterline

## Hardest challenge

The most challenging part was connecting the natural-language workload intake to the existing calculator while keeping the extracted data structured and validated. The workflow needed a clear separation between describing a workload, reviewing the extracted fields, and explicitly applying those fields to the cost calculation.

## A decision that mattered

Keeping the cost optimizer in a separate TypeScript module made the calculation logic easier to test independently of the React interface. This separation helped expand the test suite without requiring UI changes for every calculation case.

## Prompt development

The workload-intake prompt was designed to extract workload fields rather than calculate costs or choose a model. The intended safeguards are to avoid inventing missing values, return structured data, and validate the result before it is used. The prompt and schema should continue to be tested against ambiguous and incomplete user descriptions.

## Use of AI coding tools

AI assistance was used to explain requirements, help draft and revise code, troubleshoot errors, and prepare documentation. Generated suggestions were not treated as automatically correct: changes were run through the local test suite and production build, and the GitHub Actions lint failure was investigated and corrected before the successful workflow #19.

## What was learned

The project provided practical experience with React, TypeScript, API integration, input validation, cost-estimation logic, unit testing, Git workflows, CI, and deployment. It also showed the importance of checking assumptions and keeping documentation aligned with the actual implementation.

## What remains to improve

The current model catalogue and pricing need broader independent verification. The cost model should be compared with provider-specific pricing rules and benchmark evidence. Persistent storage, shareable reports, transactional email, CSV import, distributed rate limiting, and a hard global API-spend cap are not implemented. End-to-end, accessibility, performance, and security testing also remain necessary before production use.

## Self-assessment

The result is a working prototype with a deployed interface, Gemini workload extraction, a separated cost engine, automated unit tests, and CI. It is not yet a production-ready cost optimization platform. The next stage should prioritize pricing accuracy, stronger backend controls, persistent data, and user validation.
