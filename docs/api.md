# API e integracao

O backend FastAPI em `api/` e opcional. O frontend continua independente para GitHub Pages enquanto `APP_CONFIG.useMockData` e `APP_CONFIG.apiEnabled` permanecem ativos no modo mock/desabilitado.

Para conectar a API, configure `apiEnabled: true` e `apiBaseUrl: 'http://localhost:8000'` em `js/config.js`. A camada `js/api/carbon-api.js` centraliza requests, timeout e erros; os servicos de rota e distancia preservam fallback para mocks.

## Contratos

`POST /calculate` recebe `distance` e `vehicle` e retorna distancia, fator e emissao.

`POST /route` recebe `origin` e `destination` e retorna distancia em quilometros.

A geocodificacao e a rota externa ficam encapsuladas em `geocoding-service.js` e `route-service.js`, permitindo trocar o provedor sem acoplar a UI.
