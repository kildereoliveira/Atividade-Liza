
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
    stages: [
        { duration: '10s', target: 2 },
        { duration: '15s', target: 5 },
        { duration: '15s', target: 8 },
        { duration: '10s', target: 0 },
    ],

    thresholds: {
        http_req_failed: ['rate<0.01'],
        http_req_duration: ['p(95)<1500'],
    },
};

export default function () {

    const resposta = http.get(
        'https://kildereoliveira.github.io/AtividadeWhendell/'
    );

    check(resposta, {
        'Site respondeu com status 200': (r) => r.status === 200,

        'Página contém Nikola Tesla': (r) =>
            r.body.includes('Nikola Tesla'),
    });

    sleep(1);
}
