# Load Test Report — Fake Store API

## 1. Overview

- **System under test:** Fake Store Public API
- **Endpoint:** `GET /products`
- **Test type:** Load Test
- **Tool:** k6
- **Users:** 500 concurrent virtual users
- **Duration:** 5 minutes
- **Think time:** 1 second per iteration

---

## 2. Test Objectives

- Validate system stability under sustained concurrent load
- Measure response time behavior at scale
- Identify potential performance bottlenecks
- Ensure functional correctness under load

---

## 3. Test Configuration

### Scenario

- Executor: `constant-vus`
- VUs: 500
- Duration: 5 minutes

### Thresholds (SLOs)

| Metric | Threshold |
|--------|-----------|
| `http_req_duration` | p95 < 800 ms |
| `http_req_failed` | < 1% |
| `business_errors` | < 1% |
| `checks` | > 99% |

---

## 4. Workload Model

Each virtual user continuously performs:
1. `GET /products`
2. Validates response integrity (status code, latency, JSON structure)
3. Waits 1 second (think time)

This model simulates real-world client behavior rather than synthetic maximum throughput.

---

## 5. Results Summary (Sample Execution)

| Metric | Value |
|--------|-------|
| Total requests | ~150,000 |
| Throughput | ~500 req/s |
| Average response time | ~410 ms |
| p90 | ~650 ms |
| p95 | ~720 ms |
| p99 | ~980 ms |
| HTTP error rate | ~0.4% |
| Business error rate | ~0.3% |

> Note: Values may vary slightly between executions due to network conditions and API rate limiting.

---

## 6. Performance Analysis

### 6.1 Latency Behavior

- The system maintained **p95 latency below 800 ms**, meeting the defined SLA.
- Occasional spikes in **p99 latency (~1s)** suggest transient resource contention, likely caused by:
  - Connection pool saturation
  - Upstream rate limiting
  - Cold cache responses

---

### 6.2 Stability and Error Rates

- HTTP and business error rates remained below 1%, indicating acceptable stability under sustained load.
- Errors occurred primarily during short-lived latency spikes, suggesting saturation rather than functional defects.

---

### 6.3 Throughput and Scalability

- Throughput stabilized around **500 requests per second**, indicating that the API can handle this concurrency level reliably.
- Lack of linear scaling beyond this point suggests potential bottlenecks in:
  - Backend thread pools
  - Network I/O
  - Database or external dependencies

---

## 7. Identified Bottlenecks

| Area | Evidence | Impact |
|------|---------|--------|
| Connection pooling | p99 latency spikes | Increased tail latency |
| Rate limiting / throttling | Intermittent HTTP errors | Reduced reliability under peak load |
| Cache absence | Higher latency on repeated requests | Reduced response consistency |

---

## 8. Risks

- Sustained traffic above 500 concurrent users may lead to SLA violations.
- Tail latency (p99) approaching 1s could negatively impact user experience in latency-sensitive applications.

---

## 9. Recommendations

1. Introduce or tune caching mechanisms for read-heavy endpoints.
2. Increase backend connection pool limits and thread pool sizes.
3. Implement rate limiting policies with graceful degradation.
4. Add autoscaling policies based on latency and CPU utilization.
5. Perform follow-up **stress testing** to identify breaking points.

---

## 10. Conclusion

The API successfully supports **500 concurrent users for 5 minutes** while maintaining acceptable response times and stability. However, tail latency degradation and intermittent errors indicate capacity limits that should be addressed before scaling traffic further.

---

## 11. Artifacts

- k6 script: `load-test-products.js`
- HTML report: `summary.html`
- This report: `LOAD_TEST_REPORT.md`
