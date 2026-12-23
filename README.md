# 10 Categorias do Ser (Aristóteles)

Diagrama interativo e animado das **10 categorias do ser** em Aristóteles, construído em HTML/CSS/JS puro (zero dependências externas, 100% offline) a partir de um rascunho de caderno.

**Site ao vivo (GitHub Pages):** https://toybile.github.io/10-categorias-do-ser/

![10 Categorias do Ser — Quadriculado](assets/imagens/01-quadriculado.png)

## Recursos do site

- **Enquadramento sem scroll** (`fit-to-viewport`): escala automaticamente para caber inteiro em qualquer janela mantendo a proporção.
- **Legenda geométrica unificada:**
  - **`○`** = sujeito (substância primeira)
  - **`●`** = algo extrínseco ao sujeito
  - **`→`** = direção causal ou referência *ad aliud*
- **5 temas ao vivo:** `Quadriculado`, `Obsidian Dark`, `Editorial Clássico`, `Minimalista Claro` e `Esboço Técnico`.
- **Animações próprias nos 10 ícones SVG** (com controles `Sempre`, `No Hover` e `Pausado`):
  - `01. Substância`: anel tracejado giratório e eixos respirando em torno do sujeito estável em si.
  - `02. Quantidade`: expansão/contração sincronizada de grade e réguas internas.
  - `03. Qualidade`: hachura diagonal deslizante dentro de um contorno fixo.
  - `04. Relação`: arcos concêntricos e pulso *ad aliud* entre `○` e `●`.
  - `05. Ação` / `06. Paixão`: impulso percorrendo a curva de causalidade com recuo no alvo.
  - `07. Quando`: retângulo reto (igual a `Onde`) com fluxo temporal contínuo no interior.
  - `08. Onde`: retângulo reto fixo com grade espacial e cantoneiras de contenção.
  - `09. Postura`: 3 partes `○-○-○` alternando disposição espacial com arcos Bézier dinâmicos.
  - `10. Estado (Posse / Porte)`: cascas sólidas `●` adjacentes que se aproximam e afastam de `○` mantendo a fresta nítida (sem fusão).
- **Modal de estudo ao clicar em qualquer card:** termos em grego e latim, posição na derivação tomista, exemplos de Aristóteles, nota de distinção lógica/conceitual e navegação por teclado (`←` / `→` / `Esc`).

## Versão original & evolução

### 1. Rascunho original no caderno
![Rascunho original no caderno](assets/rascunho-original-caderno.jpg)

### 2. Primeiro molde básico (wireframe)
![Primeiro molde básico em P&B](assets/molde-basico-wireframe.png)

## Variações visuais exportadas (`1920×1080`)

| Tema | Preview |
|---|---|
| **Quadriculado** | ![](assets/imagens/01-quadriculado.png) |
| **Obsidian Dark** | ![](assets/imagens/02-obsidian-dark.png) |
| **Editorial Clássico** | ![](assets/imagens/03-editorial-classico.png) |
| **Minimalista Claro** | ![](assets/imagens/04-minimalista-claro.png) |
| **Esboço Técnico** | ![](assets/imagens/05-esboco-tecnico.png) |

## Parâmetros de URL úteis

- `#theme=quadriculado|obsidian|editorial|claro|esboco` — abre direto no tema desejado.
- `#anim=always|hover|paused` — define o modo de animação.
- `#modal=01..10` — abre direto o modal de estudo de uma categoria.
- `#static=1` — modo de exportação estática em `1920×1080` sem barra de controles.

## Como usar localmente

Basta abrir `index.html` diretamente no navegador. Não requer build, servidor ou instalação.

## Fontes primárias

- Aristóteles, *Categorias* (`1b25–2a4`, `6a36`, `8b26`)
- Tomás de Aquino, *In Metaphysicorum* V, lect. 9 (`n. 891–892`)
