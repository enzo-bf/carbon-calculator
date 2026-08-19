# Arquitetura

O frontend segue separacao de responsabilidades:

- `route-data.js`: fonte mockada e adaptador de busca de rotas.
- `calculator.js`: regras puras de emissao e classificacao de impacto.
- `config.js`: fatores de emissao e configuracoes do produto.
- `validators.js` e `helpers.js`: validacoes e utilidades reutilizaveis.
- `ui.js`: formatacao e renderizacao de elementos visuais.
- `app.js`: orquestracao do formulario, estado e persistencia.

O fluxo atual e `formulario -> rota -> calculadora -> UI -> localStorage`. Na integracao futura, apenas a fonte de rota deve ser substituida por um adaptador HTTP.
