# Guia para IA e desenvolvimento: sistema do gestor GetSnack

Este documento é para quem vai construir telas do sistema do gestor, seja uma pessoa ou uma IA (Claude, Copilot, Cursor etc.). Cole este arquivo inteiro no contexto da IA antes de pedir qualquer tela.

A referência visual e de código é o **Design System** em `design-system/index.html`. Abra no navegador e use a busca.

---

## 1. Regra de ouro

1. **Não invente.** Use só os componentes, classes e tokens que já existem em `css/tokens.css` e `css/components.css`. Se precisar de algo novo, pare e pergunte ao design.
2. **Seja fiel à tela existente.** Ao refazer uma tela, mantenha a mesma estrutura e as mesmas informações do sistema atual. Mude a aparência, não o conteúdo. Não acrescente campos, números ou textos que não existiam, e não tire os que existiam.
3. **Mexa só no que foi pedido.** Não altere gráficos, cards ou telas que não fazem parte do pedido.
4. **Menos é mais.** Uma tela de gestão serve para ler e decidir. Se tem informação demais, a tela falhou.

---

## 2. Vícios de IA que estão proibidos

Estes são erros que IAs cometem com frequência ao gerar telas. Todos já aconteceram neste projeto e foram corrigidos.

| Não faça | Faça |
|---|---|
| Filtro feito de chips (`Hoje` `7 dias` `30 dias` soltos) | Seletor (dropdown) do sistema. Período sempre com opção **Personalizado** (De / Até + Aplicar) |
| `<select>` nativo do navegador | Seletor do sistema (`.dd .fb .pp`), com check na opção ativa |
| Bolinha `·` separando informações | Vírgula, quebra de linha ou colunas |
| Tooltip fixo aparecendo sem hover | Todo gráfico tem **hover**: o tooltip aparece só ao passar o mouse |
| Texto conversacional ("Fique tranquilo", "Aqui você vê...") | Texto objetivo. Tooltips mostram **valores e cálculo**, nunca conversa |
| Parágrafos explicativos espalhados pela tela | Dica `?` (`gsTip`) com o cálculo |
| 6 ou mais cards de número numa linha | No máximo **4** |
| Cards esticados na largura toda | Cards totalizadores com largura fixa (até 272 px) |
| Fonte grande "pra destacar", ícone grande | Fontes e ícones pequenos (ver tamanhos abaixo) |
| Brilho/sombra azul no foco do input | Foco só com a borda verde `--primary` |
| Botões com texto nas linhas da tabela ("Editar", "Desativar") | **Só ícone**, com `title` e `aria-label` |
| Coluna de checkbox que ninguém pediu | Sem checkbox, a não ser que haja ação em massa |
| Agrupar tabela por "Hoje / Ontem / domingo" | Coluna **Data** com dia e hora ("1 dez, 17:38") e filtro de período |
| Ícone decorativo ao lado de cada item (ex.: caixinha ao lado do produto) | Sem ícone se ele não ajuda a entender nada |
| Borda colorida grossa, faixa colorida no topo de cards e cabeçalhos | Card branco com borda cinza; cor só no ícone ou no número |
| Sobretítulo "Marca, Módulo" acima do título | Título direto |
| Tag em pílula para nome principal | Nome em texto grande |
| Segmento cinza (botões colados) para escolha única em formulário | Opção única: pílulas com bolinha que vira check (`.tk-cp.rd`) |
| Obrigar a clicar no olho para abrir o item | A linha inteira abre o "ver"; o olho continua como atalho visível |
| Tabela espremida ou rótulo/valor em cada linha no celular | Card próprio: foto ou ícone, nome, linha cinza de apoio, selo e o número principal grande à direita |
| Menu hambúrguer no celular | Barra de 5 abas fixa embaixo (Início, Reposição, Estoque, Relatórios, Histórico); cada aba abre uma página de atalhos; dentro da página, Voltar no topo |
| Modal centralizado no celular | No celular todo modal abre como bottom sheet, preso embaixo, com cantos de cima arredondados |
| Input com fonte 16 px no celular | Fonte de 14 px; o meta viewport com maximum-scale=1 evita o zoom do iPhone |
| Lixeira antes do olho nas ações da linha | Ordem das ações: ver primeiro, depois editar, por último excluir |
| Ícone de erro/sucesso dentro de bolinha com fundo colorido | Só o ícone com traço na cor do estado, sem fundo (`.lgn-er`, `.gs-toast__ic`) |
| 3 campos na mesma linha | No máximo **2 por linha**; campo principal sozinho |
| Breadcrumb no desktop | Só título; em subpágina, botão **Voltar** com seta e texto |
| Modal com lista de duas pontas espremida (rótulo à esquerda, valor colado à direita) | Grid de 2 colunas: rótulo pequeno em cima, valor embaixo |
| Animação de carregamento em toda troca de página | Carregamento só em páginas pesadas (Dashboard, Indicadores, Vendas, Conciliação, Perdas, relatórios) |

---

## 3. Tamanhos

| Elemento | Tamanho |
|---|---|
| Título da página | 20 px, peso 600 |
| Título de card | 15 px, peso 600 |
| Texto, células, campos (desktop) | 13 px, peso 500 |
| Rótulos e apoio | 12 px |
| Legendas | 11 px |
| Campos no celular | 16 px (evita o zoom automático do iPhone) |
| Ícones | 14–16 px; ícone em quadrado de card: 32 px |
| Botão | altura 42 px (desktop), 46 px (celular) |
| Linha de tabela | 52 px |
| Raio | card 14 px, tabela 10 px, campo/botão 10 px, selo 999 px |

Fonte: **Montserrat**. Cores: só os tokens de `css/tokens.css` (`--primary #1d7153`, `--ink`, `--muted`, `--border`...).

---

## 4. Padrões de tela

- **Cabeçalho:** página do menu = só título (sem subtítulo). Subpágina = ícone de menu + **Voltar**, título embaixo e uma linha de contexto (gôndola, período). Ações da página à direita.
- **Filtros:** barra com busca + seletores. "Limpar filtros" só aparece quando algo mudou.
- **Tabela:** cabeçalho escuro (`#393a3c`), sem caixa alta, sem espaçamento de letras. Números à direita. Ações em ícone na última coluna. Paginação no rodapé.
- **Cards de número:**
  - *Totalizador* (históricos, Tarefas, Usuários): branco, ícone pequeno em quadrado cinza, responde aos filtros.
  - *Destaque* (relatórios, Dashboard): o primeiro é verde, os outros brancos. Máximo 4.
- **Gráficos:** hover obrigatório. Destaque só para o maior valor ou o item em hover. Em ranking, verde para os maiores e laranja para os menores.
- **Modal:** largura 560 px (440 px confirmação). Cabeçalho com título e subtítulo, X secundário com borda fina, rodapé cinza com Cancelar + ação. Não focar o X ao abrir.
- **Confirmação:** título em pergunta ("Desativar usuário?"), texto com a consequência, botão vermelho com o verbo.
- **Feedback:** toda ação concluída mostra um toast ("Usuário cadastrado"). Exclusão e desativação oferecem **Desfazer**. Erro de formulário aparece embaixo do campo e some quando a pessoa corrige.
- **Detalhe que é uma página:** se o conteúdo é grande (detalhe da gôndola, relatórios), abra uma subpágina, não um modal.
- **Relatórios para PDF:** logo Getsnack, tipo do relatório pequeno e nome de quem recebe grande. Tabelas com linhas; cabeçalho verde, laranja para "pago fora do previsto" e vermelho para "não pago".

---

## 5. Responsividade (obrigatório)

Toda tela precisa funcionar no desktop **e** no celular. Teste sempre em 1440 px e 390 px.

| Faixa | Comportamento |
|---|---|
| Desktop (≥ 1024 px) | Menu lateral aberto (248 px). O ícone de três linhas ao lado do título recolhe o menu para só ícones (72 px), com o nome no hover. |
| Tablet e celular (< 1024 px) | Menu escondido. Barra no topo com botão de menu, que abre o menu como gaveta por cima do conteúdo, com fundo escurecido. O ícone de recolher ao lado do título some. |
| Cards | 4 por linha no desktop, 2 no tablet e no celular. |
| Gráficos lado a lado | Empilham abaixo de 1100 px. |
| Filtros | Cada seletor ocupa a linha toda no celular. |
| Tabelas | Rolam na horizontal dentro do card. Nunca a página inteira. |
| Botões | Maiores no celular (46 px) para o toque. No desktop, menores (42 px). |
| Campos | 16 px no celular para o iPhone não dar zoom; 13 px no desktop. |
| Login | Imagem à esquerda (40%) no desktop; no celular, só o formulário com a marca no topo. |

---

## 6. Como a designer revisa (replique este processo)

Antes de entregar uma tela, faça você mesmo estas perguntas:

1. Está igual ao sistema atual em conteúdo? Comparei campo por campo?
2. Usei só componentes do Design System? Algum `select` nativo, chip ou cor fora dos tokens?
3. Tem informação demais? Dá para tirar algo sem perder o objetivo da tela?
4. Os textos são objetivos, sem conversa e sem `·`?
5. Todo gráfico tem hover? Nenhum tooltip fixo?
6. Testei no desktop (1440 px) **e** no celular (390 px)?
7. Mexi em alguma coisa que não foi pedida? Se sim, desfaça.
8. Cada mudança pedida foi conferida uma por uma, e não entregue meio certa?

---

## 7. Estrutura do projeto

```
index.html              # app do gestor (login + todas as páginas)
css/
  tokens.css            # cores, espaçamentos, raios, sombras
  components.css        # componentes do Design System (gs-*)
  app.css               # layout (menu, cabeçalho) e páginas
  features.css          # Tarefas e históricos
js/
  core/                 # app (menu, render), seletor, tooltip, carregamento, feedback
  pages/                # uma página por arquivo
  main.js               # inicialização
assets/                 # imagens (fundo do login)
design-system/          # catálogo pesquisável de componentes
```

- Login (protótipo): link discreto no rodapé "Protótipo, ver como gestor / repositor". Gestor = visão de computador; Repositor = visão de celular. Se a tela não for da visão escolhida, o sistema abre num quadro com a largura certa (`?sim=g|r`).
- Celular, páginas principais (Início, Reposição, Estoque, Relatórios, Histórico): atalhos em cards de 2 colunas (`.m-grid` + `.gs-card.m-gc`: ícone neutro em cima, nome embaixo), não em lista.
- Celular = visão do repositor (base: HML). Abas: Início, Reposição, Estoque, Histórico. Reposição: Planejar reposição, Reposição, Reconhecer produto, Planogramas. Estoque: Escanear NF-e, Inventário, Registrar perda. Histórico: reposição, remoções, perdas. As demais páginas ficam no backlog (`MT_COMPLETO`/`MH_COMPLETO` em js/core/mobile.js).
- Cards de atalho sempre com seta (chevron) no canto e resposta ao toque/hover, para parecerem clicáveis.
- Planejar reposição (js/pages/planejar.js, base HML /planning): Reposições planejadas (card verde) + Precisam de atenção + Separações (Ativas/Expiradas, 48h) + Nova separação em 4 etapas (Unidade, Separação, Validade, Resumo). Ao escolher a gôndola: folha "Como você quer montar a caixa?" (Importar planograma / Separar itens manuais; "Só manual" quando não tem planograma) e folha "Antes de iniciar" com as tarefas do momento "Separação – início" (obrigatórias e com foto bloqueiam o Continuar).
