import http from 'k6/http';
import { check, sleep } from 'k6';
import { Trend, Rate, Counter } from 'k6/metrics';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

// =========================
// Custom Metrics
// =========================
export const apiLatency = new Trend('api_latency', true); // trend por default em ms
export const businessErrors = new Rate('business_errors');
export const requests = new Counter('requests');

// =========================
// Test Configuration
// =========================
export const options = {
    scenarios: {
        load_test: {
            executor: 'constant-vus',
            vus: 5,
            duration: '10s',
        },
    },
    thresholds: {
        http_req_duration: ['p(95)<800'],       // SLA principal
        http_req_failed: ['rate<0.01'],         // Falhas técnicas
        business_errors: ['rate<0.01'],         // Falhas funcionais
        checks: ['rate>0.99'],                  // Qualidade funcional
    },
};

// =========================
// Test Logic
// =========================
export default function () {
    const res = http.get('https://fakestoreapi.com/products', {
        tags: { endpoint: 'GET /products' },
    });

    requests.add(1);
    apiLatency.add(res.timings.duration);

    const success = check(res, {
        'status is 200': (r) => r.status === 200,
        'response time < 800ms': (r) => r.timings.duration < 800,
        'response is valid JSON array': (r) => {
            try {
                const body = r.json();
                return Array.isArray(body) && body.length > 0;
            } catch {
                return false;
            }
        },
    });

    businessErrors.add(!success);

    sleep(1); // think time simples e realista
}

// =========================
// Native Report Generation
// =========================
export function handleSummary(data) {
    return {
        'summary.html': htmlReport(data),
    };
}
