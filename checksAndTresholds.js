import http from 'k6/http'
import { check } from 'k6'

export const options = {    
    vus: 10,
    duration: '20s',
    thresholds: {
        http_req_failed: ['rate<0.1'],
        http_req_duration: [{
            threshold: 'p(95)<300',
            abortOnFail: true,
            delayAbortEval: '10s',
        }],
    }
}

export default function () {
    const response = http.get('https://api.escuelajs.co/api/v1/categories/1')
    check(response, {
        'status is 200': (r) => r.status === 200,
        // 'response time is less than 100ms': (r) => r.timings.duration < 100,
        // 'response time is less than 200ms': (r) => r.timings.duration < 200,
        // 'response time is less than 300ms': (r) => r.timings.duration < 300,
        // 'response time is less than 400ms': (r) => r.timings.duration < 400,
        'response time is less than 500ms': (r) => r.timings.duration < 500,
    })
}
