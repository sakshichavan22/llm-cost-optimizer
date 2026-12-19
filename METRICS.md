# Product Metrics — Meterline

## 1. North Star Metric

**Weekly Workloads Optimized**

The number of unique workloads for which users complete a cost analysis and review optimization recommendations during a seven-day period.

This metric measures meaningful product usage rather than simple website visits.

## 2. Supporting Metrics

### Metric 1: Workload Analysis Completion Rate

Percentage of users who successfully complete a workload cost analysis after starting the calculator.

Formula:

Completed analyses / Started analyses × 100

### Metric 2: Optimization Engagement Rate

Percentage of completed analyses in which users review at least one optimization recommendation.

Formula:

Analyses with recommendation engagement / Completed analyses × 100

### Metric 3: Qualified Lead Conversion Rate

Percentage of visitors who submit a valid request for product information or early access.

Formula:

Valid lead submissions / Unique visitors × 100

## 3. Instrumentation

The product should record the following events:

- `calculator_started`
- `workload_submitted`
- `calculation_completed`
- `optimization_viewed`
- `lead_submitted`

Each event should include a timestamp and anonymous session identifier. Do not include API keys, confidential prompts, or personal workload content.

## 4. Initial Success Thresholds

The following are proposed initial targets, not measured results:

- Workload analysis completion rate: at least 60%.
- Optimization engagement rate: at least 40%.
- Qualified lead conversion rate: at least 5%.

Review these thresholds after collecting sufficient user activity.

## 5. Measurement Frequency

Review product metrics weekly. Identify where users abandon the calculator and improve the experience based on observed behavior.

## 6. Privacy

Collect only the minimum information needed for product analytics. Explain data collection clearly and provide appropriate consent before collecting personal information.

## 7. Current Measurement Status

These metrics define the measurement plan. Production event tracking and actual performance results must be implemented and measured before reporting them as achieved.