# TCC - Testes de Performance com K6 em API de E-commerce

## 📋 Sobre o Projeto

Este projeto foi desenvolvido como Trabalho de Conclusão de Curso (TCC) com o objetivo de aplicar conceitos de testes de performance utilizando o **K6** em uma API de e-commerce.

Os cenários implementados simulam o comportamento de usuários reais realizando operações como autenticação, consulta de produtos, cadastro de usuários, gerenciamento de carrinho e criação de pedidos, permitindo avaliar a estabilidade, desempenho e disponibilidade da aplicação sob diferentes níveis de carga.

---

## 🎯 Objetivos

- Avaliar o comportamento da API sob carga.
- Identificar possíveis gargalos de desempenho.
- Validar os requisitos de qualidade definidos para a aplicação.
- Aplicar os principais recursos e boas práticas do K6.

---

## 🛠 Tecnologias Utilizadas

- [K6](https://k6.io/)
- JavaScript ES6
- Node.js
- SharedArray (Data Driven Testing)
- Web Dashboard K6
- API REST de E-commerce

---

## ✅ Requisitos Atendidos

Este projeto contempla os seguintes conceitos exigidos na atividade:

| Requisito | Implementação |
|------------|---------------|
| Ramp-up e Ramp-down (Stages) | ✅ |
| Think Time (Sleep) | ✅ |
| Checks | ✅ |
| Thresholds | ✅ |
| Geração dinâmica de dados | ✅ |
| Reutilização de dados de outras requisições | ✅ |
| Variáveis de ambiente | ✅ |
| Data Driven Test com SharedArray | ✅ |
| Função Setup | ✅ |
| Métricas customizadas | ✅ |
| Modelo de carga fechado (Closed Model) | ✅ |

---

## 📂 Estrutura do Projeto

```text
tcc-performance-k6-ecommerce
│
├── config/
│   ├── env.js
│   └── scenarios.js
│
├── data/
│   └── users.json
│
├── helpers/
│   ├── dataGenerator.js
│   └── metrics.js
│
├── reports/
│   └── dashboard.html
│
├── src/
│   ├── middlewares/
│   │   ├── auth.js
│   │   ├── errors.js
│   │   └── config/
│   │ 
│   ├── services/
│   │   └── requestRateMonitor.js
│   │ 
│   ├── storage/
│   │   └── db.js
│   │ 
│   ├── utils/
│   │   └── performance.js
│   │ 
│   ├── app.js
│   └── server.js
│
├── tests/
│   ├── api.test.js
│   ├── ecommerce.js
│   └── investigacao.js
│
├── .env
├── package.json
└── README.md
```

---

## ⚙️ Pré-requisitos

Antes de executar os testes, certifique-se de ter instalado:

- Node.js 18+
- K6

Documentação oficial:

https://k6.io/docs/get-started/installation/

---

## 🚀 Configuração

Crie um arquivo `.env` ou utilize variáveis de ambiente para configurar a URL da API.

Exemplo:

```env
BASE_URL=http://localhost:3000
```

---

## ▶️ Executando os Testes

### Execução simples

```bash
k6 run tests/ecommerce.js
k6 run tests/investigacao.js
```

### Execução utilizando variáveis de ambiente

```bash
k6 run -e BASE_URL=http://localhost:3000 tests/ecommerce.js
```

### Execução com Web Dashboard

```bash
K6_WEB_DASHBOARD=true k6 run tests/ecommerce.js
```

### Exportando Dashboard HTML

```bash
K6_WEB_DASHBOARD=true \
K6_WEB_DASHBOARD_EXPORT=dashboard.html \
k6 run tests/ecommerce.js
```

---

## 📈 Estratégia de Carga

Os testes utilizam o modelo de carga fechado (Closed Model), controlando a quantidade de usuários virtuais simultâneos através de estágios.

Exemplo:

```javascript
stages: [
  { duration: '30s', target: 10 },
  { duration: '1m', target: 30 },
  { duration: '30s', target: 0 }
]
```

### Ramp-up e Ramp-down

Aumento ou redução gradual dos usuários virtuais configurado em config/scenarios.js.


## ⏱ Think Time

Para simular o comportamento real dos usuários, foi utilizada a função `sleep(1)` entre as operações em tests/ecommerce.js.


## ✔️ Checks

Validação em tests/ecommerce.js das respostas da API durante a execução.

## 🎯 Thresholds

Critérios mínimos de qualidade definidos em tests/eccomerce.js.

Exemplo:

http_req_duration: p(95)<1500 ms, http_req_failed: rate<0.10, checkout_duration: p(95)<1000 ms e checkout_success_rate: rate>0.90


## 🔄 Reaproveitamento de Dados

O projeto utiliza dados obtidos em uma requisição para execução de outras.

Exemplo:

1. Realização do login.
2. Captura do token JWT.
3. Utilização do token nas requisições autenticadas.


## 🎲 Geração Dinâmica de Dados

Para evitar conflitos durante os cadastros, os testes geram dados únicos em tempo de execução.


## 📊 Data Driven Testing

Os testes utilizam massa de dados externa carregada através de `SharedArray`.


## 🔧 Setup

A função `setup()` é utilizada para executar operações necessárias antes da carga principal, como:

- Autenticação;
- Consulta de dados iniciais;
- Preparação do ambiente.


## 📉 Métricas Customizadas

Foram implementadas métricas personalizadas (Trend, Rate e Counter) para duração, sucesso e quantidade de pedidos.


## 📌 SLOs Avaliados

Os testes consideram os seguintes objetivos de nível de serviço (SLO):

| Métrica | Meta |
|----------|------|
| Latência média | Até 400 ms |
| Taxa de erro | Até 1% |

---

## 🏆 Bônus (Análise de Performance)


---

## 📄 Evidências Entregues

### 1. Repositório GitHub

Este repositório contém toda a implementação do projeto.

### 2. Dashboard HTML

Arquivo exportado pelo K6 contendo os resultados da execução.

```text
reports/dashboard-ecommerce.html
reports/dashboard-investigacao.html
```

### 3. Documento de Evidências (Bônus)

Documento contendo:

- Endpoints analisados;
- Evidências de lentidão;
- Evidências de erros;
- Resultados obtidos nos testes.

---

## 👩‍💻 Autora

**Luisa Cavalheiro**

Graduanda em Tecnologia em Sistemas para Internet.

---

## 📚 Referências

- https://k6.io
- https://grafana.com/products/k6/
- https://k6.io/docs/
- https://grafana.com/docs/k6/latest/