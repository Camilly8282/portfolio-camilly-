# Portfólio — Camilly Almeida

**Software Developer | Full Stack | Automation & AI**

Portfólio pessoal desenvolvido com **React 18 + Vite**, CSS moderno (sem frameworks de UI) e fontes self-hosted (Sora, Inter, JetBrains Mono).

## Executar localmente

Requisitos: Node.js 18+ (recomendado 20).

```bash
npm install
npm run dev       # http://localhost:5173
```

Build de produção:

```bash
npm run build     # gera a pasta dist/
npm run preview   # serve o build em http://localhost:4173
```

## Onde editar o conteúdo

Todo o conteúdo fica em `src/data/` — não é preciso mexer nos componentes.

| Arquivo | O que contém |
| --- | --- |
| `src/data/profile.js` | Nome, títulos, links (GitHub, LinkedIn, **e-mail**), texto "Sobre mim", experiências e stack |
| `src/data/projects.js` | Projetos: descrição, problema, objetivo, fluxo do diagrama, funcionalidades, tecnologias, imagens, links |

### Campos configuráveis

- **E-mail** — `profile.links.email`. Vazio = o e-mail fica oculto e o botão principal de contato leva ao LinkedIn. Preenchido = aparecem "Enviar e-mail" e "Copiar e-mail".
- **LinkedIn** — `profile.links.linkedin` (já preenchido).
- **Períodos das experiências** — `experience[].period` (vazio = oculto). Ex.: `'2023 — 2024'`.
- **Repositório / demonstração de projeto** — `projects[].repo` e `projects[].demo`. Quando preenchidos, aparecem botões no modal do projeto.
- **Imagens de projeto** — coloque os arquivos em `public/projetos/` e adicione em `images`:
  ```js
  images: [{ src: 'projetos/indussafe-prototipo.jpg', alt: 'Protótipo do IndusSafe com ESP32' }]
  ```
- **Projeto corporativo** — `confidential: true` mostra o aviso de que código e telas não são públicos.

> Os textos de "Contexto do problema", "Objetivo" e as etapas do diagrama de fluxo foram escritos a partir das descrições fornecidas, sem métricas ou resultados inventados. Revise-os e ajuste conforme a realidade de cada projeto.

### Adicionar um projeto

Copie um objeto do array `projects`, altere `id` (único), `number` e os textos. Em `visual`, escolha uma das ilustrações disponíveis: `document`, `portal`, `wave`, `sensor`, `leaf`, `chart`.
Categorias válidas estão em `CATEGORIES` (o filtro é gerado automaticamente).

## Estrutura

```
├── index.html                 # SEO, Open Graph, JSON-LD
├── public/                    # favicon, og-image, robots.txt, imagens de projetos
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── data/                  # ← conteúdo editável
│   ├── hooks/useReveal.js     # animações de entrada e seção ativa do menu
│   ├── components/
│   │   ├── Navbar.jsx         # menu fixo + menu mobile
│   │   ├── Hero.jsx           # abertura com editor de código animado
│   │   ├── About.jsx
│   │   ├── Experience.jsx     # timeline
│   │   ├── Projects.jsx       # filtro por categoria + cards
│   │   ├── ProjectModal.jsx   # detalhes (problema, objetivo, fluxo, tecnologias)
│   │   ├── FlowDiagram.jsx    # diagrama de arquitetura responsivo
│   │   ├── ProjectVisual.jsx  # ilustrações técnicas em SVG
│   │   ├── Stack.jsx
│   │   ├── Contact.jsx
│   │   └── ...
│   └── styles/global.css      # tokens de design, componentes e responsividade
└── .github/workflows/deploy.yml
```

## Publicar

### Vercel

1. Suba o projeto para um repositório no GitHub.
2. Em [vercel.com](https://vercel.com) → **Add New Project** → importe o repositório.
3. A Vercel detecta Vite automaticamente (build `npm run build`, saída `dist`). Clique em **Deploy**.

### GitHub Pages

O workflow `.github/workflows/deploy.yml` já está pronto.

1. Suba o projeto para o GitHub (branch `main`).
2. No repositório: **Settings → Pages → Source: GitHub Actions**.
3. Cada push na `main` publica em `https://camilly8282.github.io/<nome-do-repositorio>/`.

> Dica: para usar `https://camilly8282.github.io/` (sem subpasta), crie o repositório com o nome `camilly8282.github.io`.

O `vite.config.js` usa `base: './'`, então o mesmo build funciona na raiz (Vercel) ou em subpasta (GitHub Pages).

### Imagem de compartilhamento

`public/og-image.png` (1200×630) é exibida ao compartilhar o link no LinkedIn/WhatsApp. Para melhor resultado, após publicar troque em `index.html` o `og:image` por uma URL absoluta, ex.: `https://seu-dominio/og-image.png`.

## Acessibilidade e desempenho

- HTML semântico, link "Pular para o conteúdo", foco visível e navegação por teclado.
- Modal com `role="dialog"`, foco preso dentro do modal, fechamento por `Esc` e retorno do foco ao botão de origem.
- Respeita `prefers-reduced-motion` (desativa animações).
- Sem bibliotecas de animação: tudo em CSS + IntersectionObserver.
- Fontes self-hosted com `unicode-range` (só o subset latino é baixado).
