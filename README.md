# `<biasantana.dev/>` — Portfólio

Portfólio pessoal desenvolvido do zero com **HTML5**, **CSS3** e **JavaScript (ES Modules)**. O foco do projeto é apresentar meus sistemas Full-Stack, minha base técnica e canais diretos de contato em uma interface leve e rápida.

🔗 **Acesse no ar:** [biasantana-dev.github.io/portfolio](https://biasantana-dev.github.io/portfolio/)

---

## Decisões de Arquitetura & Interface

- **Identidade visual (HUD / terminal):** fundo escuro (`#080b10`), filetes estruturais de `1px`, tipografia monoespaçada (`Fira Code`) para coordenadas e metadados combinada com `Plus Jakarta Sans` para leitura, usando **ciano (`#00f0ff`)** para marcações técnicas e **roxo (`#a855f7`)** para ações principais.
- **Alinhamento por trilhos verticais:** no desktop, todas as seções compartilham a mesma grade de três colunas (`210px · 1fr · 280px`), mantendo os eixos verticais alinhados do topo ao rodapé.
- **Design Tokens isolados:** cores, fontes, raios de borda e transições ficam centralizados em `css/tokens.css` para facilitar manutenção e consistência visual.
- **JavaScript modular (ES Modules nativos):** dividido por responsabilidade, sem dependências externas:
  - **Scroll Spy (`IntersectionObserver`):** destaca na barra superior a seção visível durante a rolagem sem sobrecarregar a thread principal.
  - **Menu mobile acessível:** controle de abertura e fechamento com suporte à tecla `Esc`, clique no overlay e atributos `aria-expanded`.
  - **Cópia rápida de e-mail:** usa a Clipboard API com fallback automático para navegadores sem suporte.

---

## Estrutura do Projeto

```text
portfolio/
├── index.html          # Estrutura semântica, SEO, Open Graph e seções
├── favicon.svg         # Ícone vetorial minimalista (<dev/>)
├── curriculo.pdf       # Currículo disponível para download direto
├── assets/
│   └── og-cover.png    # Imagem de pré-visualização para redes sociais (1200x630)
├── css/
│   ├── tokens.css      # Variáveis globais (cores, tipografia, bordas e transições)
│   └── style.css       # Layout responsivo mobile-first e estados interativos
└── js/
    ├── main.js         # Ponto de entrada (ES Modules)
    ├── navegacao.js    # Menu mobile e Scroll Spy da navegação
    └── contato.js      # Cópia rápida de e-mail com feedback visual
```
---

## Contato

- **E-mail:** beatrizsantana.dev@gmail.com
- **LinkedIn:** [linkedin.com/in/beatriz-santana-dev8](https://www.linkedin.com/in/beatriz-santana-dev8)
- **GitHub:** [github.com/biasantana-dev](https://github.com/biasantana-dev)
