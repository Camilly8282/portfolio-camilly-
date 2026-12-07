# Visuais conceituais dos projetos

As 15 imagens em `public/projetos/conceito/` são **representações conceituais em 3D**, geradas com Three.js neste estúdio
(mesmo fundo, mesma luz e mesma paleta escura com laranja/ouro). Nenhuma imita uma tela real: as interfaces são blocos abstratos, sem dados.

Para gerar de novo:

```bash
cd tools/visuais
ln -s ../../node_modules/three three
python3 -m http.server 4180 &
python3 render.py parts-collection,notas-fiscais,wave,caica,petzin   # salva PNGs em out/
```

Depois converta para `.webp` (1600×1200) em `public/projetos/conceito/<id>.webp`.
Cada projeto é uma função em `scenes` dentro de `index.html`.
