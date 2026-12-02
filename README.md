# GetSnack: sistema do gestor (protótipo)

Protótipo navegável do redesign do sistema do gestor da GetSnack, com o Design System e o guia para desenvolvimento com IA.
Link do protótipo: https://rayanearaujoc.github.io/getsnack/
## Como abrir

Não precisa instalar nada. Abra `index.html` no navegador, ou rode um servidor local:

```bash
npx serve .
```

- **App:** `index.html`. Na tela de login, qualquer e-mail e senha (ou nenhum) entram no sistema. Os estados de erro do login estão no Design System.
- **Design System:** `design-system/index.html`, com busca de componentes, estados e regras de uso.
- **Guia para IA:** `AI_GUIDELINES.md`. Entregue este arquivo à IA antes de pedir qualquer tela.

## Estrutura

| Pasta | Conteúdo |
|---|---|
| `css/` | `tokens.css`, `components.css`, `app.css`, `features.css` (carregados nesta ordem pelo `index.html`) |
| `js/core/` | Base do app: menu e render, seletor, tooltip, carregamento, toast e confirmação |
| `js/pages/` | Uma página por arquivo (`dashboard.js` usa funções de `indicadores.js`) |
| `assets/` | Imagens |
| `design-system/` | Catálogo de componentes |

Os scripts são JavaScript puro, sem build, e compartilham o escopo global. **A ordem dos `<script>` no `index.html` importa.**

## Dados

Os números são de exemplo, montados a partir das telas do sistema atual. Nada se conecta a uma API.
