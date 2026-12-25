# 10 Categorias do Ser (Aristóteles)

Diagrama interativo e animado das **10 categorias do ser** em Aristóteles, construído em HTML/CSS/JS puro (zero dependências externas, 100% offline) a partir de um rascunho de caderno.

**Site ao vivo (GitHub Pages):** https://toybile.github.io/10-categorias-do-ser/

![10 Categorias do Ser — Quadriculado](assets/imagens/01-quadriculado.png)

## Recursos

- **5 layouts intercambiáveis no topo:**
  - **`Mapa`** — grade enxuta de 3 colunas sem caixas tracejadas aninhadas, com alternador **`Resumo | Completo`**.
  - **`Estudo`** — *split master-detail* com índice silencioso à esquerda e inspetor completo ao vivo à direita (navegação `←` / `→`).
  - **`Editorial`** — 3 faixas horizontais abertas separadas por filetes de `1px`, com tipografia serifada e 6 colunas limpas na faixa extrínseca.
  - **`Clássico`** — organização original completa (contêineres tracejados, cabeçalhos em pílula, descrições, tags e exemplos visíveis em todos os cards).
  - **`Praticar`** — 16 desafios de recuperação ativa classificando frases nas 10 categorias (incluindo armadilhas clássicas como *Estado × Qualidade*, *Onde × Postura* e *Ação × Paixão*), com revelação do diagrama SVG após a resposta, explicação formativa e progresso salvo localmente.
- **Nitidez nativa 1:1 e zero scroll** em telas desktop (layout fluido nativo com `flex`/`grid` e `clamp()`, sem `transform: scale`).
- **5 temas ao vivo:** `Quadriculado`, `Obsidian Dark`, `Editorial`, `Claro` e `Esboço`.
- **Legenda geométrica unificada:**
  - **`○`** = sujeito (substância primeira)
  - **`●`** = algo extrínseco ao sujeito
  - **`→`** = direção causal ou referência *ad aliud*
- **Animações geométricas próprias nos 10 ícones SVG** (modos `No Hover` [padrão; `"Só no inspetor"` em `Estudo`], `Sempre` e `Pausado`, respeitando `prefers-reduced-motion`):
  - `01. Substância`: anel tracejado giratório e eixos respirando em torno do sujeito estável em si.
  - `02. Quantidade`: expansão/contração sincronizada do círculo/grade e réguas internas.
  - `03. Qualidade`: hachura diagonal contínua de 20 linhas dentro do contorno fixo (loop sem cantos vazios).
  - `04. Relação`: arcos concêntricos e pulso *ad aliud* entre `○` e `●`.
  - `05. Ação` / `06. Paixão`: impulso percorrendo a curva de causalidade com recuo no alvo.
  - `07. Quando`: retângulo reto (igual a `Onde`) com fluxo temporal contínuo no interior.
  - `08. Onde`: retângulo reto fixo com grade espacial e cantoneiras de contenção.
  - `09. Postura`: 3 partes `○-○-○` alternando disposição espacial com arcos Bézier dinâmicos.
  - `10. Estado (Posse / Porte)`: cascas sólidas `●` adjacentes que se aproximam e afastam de `○` mantendo a fresta nítida (sem fusão).
- **Modal de estudo (em `Mapa` e `Editorial`):** termos em grego e latim, posição na derivação tomista, exemplos de Aristóteles, nota de distinção lógica/conceitual e navegação por teclado (`←` / `→` / `Esc`).

## Versão original & evolução

### 1. Rascunho original no caderno
![Rascunho original no caderno](assets/rascunho-original-caderno.jpg)

### 2. Primeiro molde básico (wireframe)
![Primeiro molde básico em P&B](assets/molde-basico-wireframe.png)

## Variações visuais exportadas (`4K · 3840×2160`)

| Tema | Preview |
|---|---|
| **Quadriculado** | ![](assets/imagens/01-quadriculado.png) |
| **Obsidian Dark** | ![](assets/imagens/02-obsidian-dark.png) |
| **Editorial Clássico** | ![](assets/imagens/03-editorial-classico.png) |
| **Minimalista Claro** | ![](assets/imagens/04-minimalista-claro.png) |
| **Esboço Técnico** | ![](assets/imagens/05-esboco-tecnico.png) |

## Downloads em 8K (`7680×4320`)

Links diretos (mantidos fora do embed do README para carregamento rápido da página):

- [01 · Quadriculado (8K)](assets/imagens-8k/01-quadriculado-8k.png)
- [02 · Obsidian Dark (8K)](assets/imagens-8k/02-obsidian-dark-8k.png)
- [03 · Editorial Clássico (8K)](assets/imagens-8k/03-editorial-classico-8k.png)
- [04 · Minimalista Claro (8K)](assets/imagens-8k/04-minimalista-claro-8k.png)
- [05 · Esboço Técnico (8K)](assets/imagens-8k/05-esboco-tecnico-8k.png)

## Parâmetros de URL úteis

- `#layout=mapa|estudo|editorial|classico|praticar` — abre direto no layout desejado.
- `#density=resumo|completo` — controla a densidade do layout `Mapa`.
- `#theme=quadriculado|obsidian|editorial|claro|esboco` — abre direto no tema desejado.
- `#anim=hover|always|paused` — define o modo de animação.
- `#selected=01..10` — pré-seleciona uma categoria no layout `Estudo`.
- `#modal=01..10` — abre direto o modal de estudo de uma categoria.
- `#static=1` — modo de exportação estática em `1920×1080` sem barra de controles.
- `?selftest=1` — executa a auditoria automatizada de overflow, IDs únicos e navegação no DOM.

## Como usar localmente

Basta abrir `index.html` diretamente no navegador. Não requer build, servidor ou instalação.

## Fontes primárias

- Aristóteles, *Categorias* (`1b25–2a4`, `6a36`, `8b26`)
- Tomás de Aquino, *In Metaphysicorum* V, lect. 9 (`n. 891–892`)
