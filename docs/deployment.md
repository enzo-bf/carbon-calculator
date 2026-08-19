# Deploy

## Frontend / GitHub Pages

1. Envie o repositorio para o GitHub.
2. Abra `Settings > Pages`.
3. Selecione `Deploy from a branch`.
4. Escolha `main` e `/root`.
5. Salve.

O frontend funciona sem backend usando as rotas mockadas. Para usar a API, hospede o FastAPI separadamente e configure CORS e `APP_CONFIG.apiBaseUrl`.

## Backend / Docker

```bash
cd carbon-calculator/api
docker build -t carbon-calculator-api .
docker run --rm -p 8000:8000 carbon-calculator-api
```
