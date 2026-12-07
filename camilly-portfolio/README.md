# camilly.dev — portfólio de Camilly Almeida

**Software Developer | Full Stack | Automation & AI** · Manaus, AM

Next.js (export estático) + React + Tailwind CSS + GSAP/ScrollTrigger + Lenis + Three.js/React Three Fiber + Framer Motion.
Decisões de design (paleta, tipografia, grid, animações): ver [`DESIGN.md`](./DESIGN.md).

## Rodar localmente

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # gera out/ (HTML estático)
```

## Onde editar o conteúdo

| Arquivo | O que contém |
| --- | --- |
| `data/profile.js` | nome, frase do hero, links (e-mail, GitHub, LinkedIn, **WhatsApp**), história, experiência, stack |
| `data/projects.js` | os 15 projetos (resumo, categorias, tecnologias, imagens, links) |
| `data/featured.js` | os 5 destaques: problema, solução, resultado e forma 3D |

- **WhatsApp:** preencha `profile.links.whatsapp` só com números (ex.: `5592999999999`). Vazio = botão oculto.
- **Imagens:** em `public/projetos/`. As telas dos projetos são **visuais conceituais com dados fictícios** e aparecem assim no site; marque `real: true` na imagem que for print/foto real.

## Deploy

- **Vercel:** `vercel.json` define o framework como Next.js. Root Directory do projeto: `camilly-portfolio`.
- **GitHub Pages:** `.github/workflows/deploy.yml` gera o build com o caminho do repositório.
