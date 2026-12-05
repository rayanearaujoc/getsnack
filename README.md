# GetSnack: sistema do gestor (protótipo)

Protótipo navegável do redesign do sistema do gestor da GetSnack, com o Design System e o guia para desenvolvimento com IA.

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

## Storybook

O Design System também roda no Storybook, com cada componente e seus estados navegáveis, o HTML de cada estado e a troca de tamanho de tela (celular, tablet).

```bash
cd storybook
npm install
npm run storybook
```

Abre em `http://localhost:6006`. Para gerar a versão estática (para publicar): `npm run build-storybook`, que cria `storybook/storybook-static/`.

O Storybook não tem cópia própria dos componentes: ele lê o CSS de `css/` e o catálogo `design-system/catalog.js`. Para mudar ou criar um componente, edite o `catalog.js`; as stories são geradas de novo toda vez que o Storybook roda. O app continua abrindo sem instalar nada.

## Dados

Os números são de exemplo, montados a partir das telas do sistema atual. Nada se conecta a uma API.
