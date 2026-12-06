# DESIGN.md — camilly.dev

Redesign do portfólio de Camilly Almeida. Referências de **padrão** (não de layout): trionn.com, pasqua.it, palmo.co.in.

## O que as referências têm em comum (e o que pegamos)

| Padrão | Trionn | Pasqua | Palmo | Como entra aqui |
|---|---|---|---|---|
| Loader | contador + marca | transição de entrada curta | revelação da marca | contador 0–100 com `camilly.dev`, ~1,8 s, uma vez por sessão |
| Hero | tipografia gigante ocupando a largura | imagem grande + pouco texto | frase forte, muito respiro | frase gigante + campo 3D de partículas |
| Ritmo de scroll | seções pinadas, scroll suave | parallax lento em imagens | revelações em sequência | Lenis + ScrollTrigger, uma seção pinada (história) |
| Projetos | imagens enormes, lista índice | composição editorial assimétrica | casos com contexto | 5 destaques grandes e assimétricos + índice com filtro |
| Micro-interações | cursor/hover magnético | hover sutil em imagens | sublinhados animados | só onde há ação: hover em linhas, abrir/fechar projeto |

## Conceito: o Encontro das Águas

Camilly é de Manaus. Em frente à cidade, o Rio Negro (escuro, cor de chá) e o Solimões (barrento, cor de areia) correm lado a lado sem se misturar por quilômetros — e depois viram um só rio.
É a metáfora do trabalho dela: **processo** e **código** são duas águas diferentes; o resultado aparece quando elas se encontram.

- O campo de partículas 3D tem **duas cores** (negro e barrento) que começam separadas e se encontram.
- A seção de história (processo → código → resultado) é literalmente esse encontro, controlado pelo scroll.

## Paleta

| Nome | Hex | Uso |
|---|---|---|
| Negro | `#1C1612` | texto, seções escuras (é o Rio Negro, um marrom-chá, não um preto neutro) |
| Barrento | `#B4865A` | a "segunda água": partículas, detalhes, estado ativo do filtro |
| Areia | `#E6E1D8` | fundo claro principal (cinza-areado, mais frio que creme) |
| Margem | `#CFC7BA` | linhas, bordas, fundos secundários |
| Espuma | `#F4F1EC` | texto sobre fundo Negro |
| Barrento claro | `#D9B48C` | Barrento sobre fundo escuro (contraste AA) |

Sem gradiente roxo/azul, sem neon. Nenhuma cor extra além dessas seis.

## Tipografia

- **Bricolage Grotesque** (variável, self-hosted): display. Usada grande, peso 700–800, tracking negativo (-0.04em), entrelinha 0.88. É o elemento memorável do site.
- **Instrument Sans** (variável): corpo, legendas, botões. 16–18 px, entrelinha 1.55, linhas ≤ 68 caracteres.
- Sem fonte mono, sem rótulos em caixa alta, sem palavra isolada colorida em título.

Escala (clamp, fluida): 13 · 16 · 18 · 24 · 36 · 56 · 96 · até 15vw no hero.

## Grid

- 12 colunas, gutter 24 px (16 px no celular), margem lateral `clamp(20px, 4vw, 64px)`.
- Alinhamento à esquerda em tudo. Texto de leitura nunca passa de 7 colunas.
- Destaques alternam composição (imagem 8 col + texto 4 col / texto 5 col + imagem 7 col / imagem sangrando) para não virarem "cards iguais".
- Respiro: seções com `clamp(96px, 16vh, 200px)` de padding vertical.

## Tom de voz

Primeira pessoa, direto, concreto. Frases curtas. Nada de "apaixonada por tecnologia". O texto diz o que o sistema fazia, para quem, e o que mudou — com os fatos reais (prêmios, stack, escopo). Nenhum número inventado.

## Estrutura das seções

1. **Loader** — fundo Negro, `camilly.dev` + contador 0→100 grande. Sai com uma cortina subindo.
2. **Hero** — "Eu entendo o processo antes do código." em tipografia gigante; partículas 3D à direita (duas águas); linha de fatos: 2+ anos · 15 projetos · Medalha Diamante · 2× 2º lugar; foto pequena com nome e cargo.
3. **História (pinada)** — 3 etapas reais de sequência: Processo → Código → Resultado. As partículas vão de caos (processo) a grade (código) a um único fluxo (resultado).
4. **Destaques** — Parts Collection System, Automação de Notas Fiscais, WAVE, CAIÇA, PetzIn. Imagem grande + Problema / Solução / Resultado. Selo "Visual conceitual" nos projetos sem tela pública.
5. **Índice de projetos** — os 15, em lista com filtro por categoria. Clique expande a linha com resumo, stack e links.
6. **Experiência** — Grupo Alemã, LG, TOTVS em linha do tempo com datas.
7. **Stack** — enxuta: 4 grupos, só o principal.
8. **Contato** — e-mail gigante clicável, GitHub, LinkedIn, botão de WhatsApp.

## Animações (todas entre 0,3 s e 0,8 s, `power3.out` / `expo.out`)

| Elemento | Gatilho | Comportamento | Duração |
|---|---|---|---|
| Loader | carregamento | contador 0→100; cortina sobe | 1,8 s total, saída 0,8 s |
| Título do hero | fim do loader | letras sobem de dentro de uma máscara, em cascata (stagger 0,02 s) | 0,8 s |
| Partículas do hero | mouse / tempo | rotação lenta; parallax leve com o mouse; as duas cores se aproximam com o scroll | contínuo |
| História | scroll (pinado) | partículas fazem morph caos → grade → fluxo; texto troca por etapa | scrub |
| Imagens dos destaques | scroll | parallax sutil (±8%) dentro da máscara | scrub |
| Partículas dos destaques | projeto ativo | morph para a forma do projeto | 0,8 s |
| Linha do índice | hover / clique | sublinhado cresce; ao clicar, abre com altura animada | 0,4 s |
| Filtro | clique | linhas saem/entram com fade | 0,3 s |
| E-mail do contato | hover | sublinhado Barrento cresce da esquerda | 0,4 s |

`prefers-reduced-motion`: sem loader, sem parallax, sem pin; partículas paradas; tudo visível.
