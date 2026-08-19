# Carbon Calculator

Calculadora frontend de emissoes de CO2 para trajetos de veiculos. A aplicacao funciona sem backend usando rotas mockadas e pode consumir uma API FastAPI por configuracao.

## Execucao frontend

Abra `index.html` com Live Server ou execute:

```powershell
python -m http.server 5500
```

Acesse `http://localhost:5500`.

## Testes

Requer Node.js 18+:

```powershell
npm test
```

## Execucao backend

```powershell
cd api
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

A API fica em `http://localhost:8000` e a documentacao em `/docs`. Para Docker, consulte `api/Dockerfile`.

## Estrutura

- `index.html`: entrada da aplicacao.
- `css/`: variaveis, estilos e responsividade.
- `js/app.js`: orquestracao do fluxo da UI.
- `js/services/`: distancia, rotas, geocodificacao e emissao.
- `js/api/`: cliente HTTP para o backend.
- `assets/data/vehicle-factors.js`: fatores centralizados dos veiculos.
- `api/`: backend FastAPI opcional.
- `tests/`: testes unitarios de calculo, distancia, rotas e API client.
- `docs/`: arquitetura, API, roadmap, emissao e deploy.

## Configuracao

O modo mock e o padrao para manter compatibilidade com GitHub Pages. Em `js/config.js`, configure `apiEnabled`, `apiBaseUrl` e `useMockData` para conectar uma API. Falhas de API retornam automaticamente aos dados mockados quando a rota existe.

## Roadmap

- Fase 1: rotas mockadas, calculadora, dashboard e historico.
- Fase 2: distancia manual e servico de distancia.
- Fase 3: geocodificacao, rotas reais e FastAPI.
- Fase 4: fatores extensriveis, historico exportavel e indicadores.

## GitHub Pages

Em `Settings > Pages`, selecione `Deploy from a branch`, escolha `main` e `/root`. O frontend nao depende do backend quando esta em modo mock.
