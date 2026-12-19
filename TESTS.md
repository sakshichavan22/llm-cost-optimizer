
# Test Documentation

## Automated Test Results

The project uses Vitest for automated testing.

**Latest test result:**
- Test files passed: 2
- Total tests passed: 20
- Failed tests: 0

## Cost Optimizer Tests

10 tests cover:
- Model cost calculation
- Zero-request workloads
- Invalid workload values
- Cheapest eligible model selection
- Model routing savings
- Prompt caching savings
- Batch processing savings
- Committed capacity savings
- Invalid discount values
- Invalid cache hit rates

## Workload Validation Tests

10 tests cover:
- Valid workload acceptance
- Empty workload rejection
- Maximum workload limit
- Missing workload name
- Negative request values
- Negative input tokens
- Negative output tokens
- Invalid repeated-prefix rate
- Invalid batch eligibility rate
- Invalid quality tier

## Production Build

The following command completed successfully:

`npm run build`

TypeScript compilation and Vite production build both passed.

## Limitations

These tests cover the current calculation and validation modules. They do not constitute end-to-end browser testing or live provider API testing.
