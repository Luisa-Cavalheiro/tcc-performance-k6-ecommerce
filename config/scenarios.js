export const scenarios = {
    // Modelo Fechado: baseado em VUs com Ramp-up, Platô e Ramp-down
    jornada_compra_fechado: {
        executor: 'ramping-vus',
        exec: 'jornadaCompra',
        startVUs: 0,
        stages: [
            {
                duration: '20s',
                target: 5
            },
            {
                duration: '40s',
                target: 5
            },
            {
                duration: '20s',
                target: 0
            }
        ]
    },
    // Modelo Aberto: baseado em Throughput (requisições/segundo) independente da latência
    consulta_produtos_aberto: {
        executor: 'ramping-arrival-rate',
        exec: 'consultaProdutos',
        startRate: 5,
        timeUnit: '1s',
        preAllocatedVUs: 20,
        maxVUs: 60,
        stages: [
            {
                duration: '20s',
                target: 20
            },
            {
                duration: '40s',
                target: 20
            },
            {
                duration: '20s',
                target: 0
            }
        ]
    }
};