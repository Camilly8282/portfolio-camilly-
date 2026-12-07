# Mockups dos projetos

As imagens em `public/projetos/conceito/` são **mockups conceituais** das telas de cada projeto, no visual do portfólio
(escuro + laranja), dentro de um notebook ou celular. Os dados são fictícios e não há métricas de resultado nas telas.
No Rio Seguro, a tela do app e a foto do protótipo são **reais**.

Para gerar de novo (a partir da pasta `camilly-portfolio/`):

```bash
python3 -m http.server 4190 &
cd tools/visuais && mkdir -p out && python3 render.py parts-collection,petzin   # salva PNGs em out/
```

Depois converta para `.webp` (1600×1200) em `public/projetos/conceito/<id>.webp`.
Cada tela é uma função em `S` dentro de `index.html`.
