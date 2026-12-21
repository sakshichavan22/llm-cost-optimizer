# Test Documentation — Meterline

## Verified automated results

Verification date: 21 December 2026.

The latest local test output supplied for this project reported:

- Test runner: Vitest 5.1.2
- Test files passed: 2
- Tests passed: 28
- Tests failed: 0
- `src/engine/costOptimizer.test.ts`: 18 tests
- `src/engine/workloadValidation.test.ts`: 10 tests

The latest supplied local production-build output also completed successfully using `npm run build` (`tsc -b && vite build`).

The user also confirmed that GitHub Actions workflow #19 for commit `7ab5744` completed successfully and that the latest Vercel deployment showed Ready.

## Cost optimizer coverage

The 18 cost optimizer tests cover model cost calculations, zero-request workloads, invalid model/workload values, quality-eligible model selection, the no-eligible-model case, routing savings, caching estimates including separate cache read/write costs, batch savings and eligibility, committed-capacity savings, and invalid rate/quality inputs.

## Workload validation coverage

The 10 workload validation tests cover valid and invalid workload inputs, empty/missing fields, request and token bounds, repeated-prefix rate, batch eligibility rate, and quality-tier validation.

## Commands to reproduce

```bash
npm run lint
npm test
npm run build
```

## Scope and limitations

These are automated unit tests for the validation and cost-engine modules. They are not end-to-end browser tests, load tests, security penetration tests, live provider billing tests, or proof that configured pricing is current. The test suite does not verify the accuracy of savings assumptions against a provider's billing system.
