# Carbon Calculator API

Backend opcional em FastAPI para integrar a calculadora a uma aplicacao hospedada fora do GitHub Pages.

## Executar localmente

```bash
cd carbon-calculator/api
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Documentacao interativa: `http://localhost:8000/docs`.

## Endpoints

- `GET /health`
- `POST /calculate` com `{ "distance": 100, "vehicle": "car" }`
- `POST /route` com `{ "origin": "Sorocaba", "destination": "Sao Paulo" }`

A implementacao inicial usa os mesmos dados mockados do frontend. O proximo adaptador pode conectar OpenRouteService sem alterar os contratos HTTP.
