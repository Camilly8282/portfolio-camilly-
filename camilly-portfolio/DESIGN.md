# DESIGN.md — camilly.dev

Redesign do portfólio de Camilly Almeida, versão cinematográfica: o site deve parecer um vídeo. Referências de **padrão** (não de layout): trionn.com, pasqua.it, palmo.co.in.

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

## Estrutura: o site como um vídeo (cada scroll é uma cena)

O site é montado como uma sequência de cenas. Cada cena tem uma entrada, um momento parado e uma saída, sempre controlados pelo scroll (scrub), como se a pessoa estivesse avançando um vídeo.

| # | Cena | Fundo | O que acontece |
|---|---|---|---|
| 0 | **Loader** | Negro | `camilly.dev` + contador 0→100; a cortina sobe. |
| 1 | **Hero: CAMILLY / ALMEIDA** (agora parte da abertura em filme) | Areia + 3D em tela cheia | Nome gigante (a 2ª linha alinhada à direita) sobre as duas águas. Ao rolar, as linhas se afastam para os lados e as águas se encontram. Abaixo: "Eu entendo o processo antes do código." e os destaques reais. |
| 2 | **Processo → Código → Resultado** | Negro + 3D | Cena presa por 300vh. Partículas: caos → grade → um só rio. O texto troca a cada etapa. |
| 3 | **Projetos em destaque** | Negro | 5 cenas presas (240vh cada). A imagem conceitual abre de um recorte pequeno até o quadro inteiro, o título sobe letra por letra, Problema / Solução / Resultado entram em sequência. A cena escurece quando a próxima chega. |
| 4 | **Todos os 15** | Areia | Grade filtrável com ritmo editorial (7+5, 4+4+4, 5+7, 6+6 colunas e proporções diferentes). Clique abre o resumo num painel. |
| 5 | **Experiência** | Areia | Grupo Alemã, LG e TOTVS com datas. |
| 6 | **O que vem junto** | Barrento | Cena presa com 4 painéis em scroll horizontal: diagnóstico, ponta a ponta, indústria e dados, inglês. |
| 7 | **Stack** | Areia | 4 grupos, só o principal. |
| 8 | **Contato** | Negro | E-mail gigante, GitHub, LinkedIn e botão de WhatsApp. |

No celular, as cenas presas viram blocos empilhados (sem prender a tela), mantendo as entradas de texto.

## Animações (todas entre 0,3 s e 0,8 s, `power3.out` / `expo.out`; as de scroll usam scrub)

| Elemento | Gatilho | Comportamento | Duração |
|---|---|---|---|
| Loader | carregamento | contador 0→100; cortina sobe | 1,5 s + saída 0,8 s |
| CAMILLY / ALMEIDA | fim do loader | letras sobem de dentro de uma máscara (stagger 0,035 s) | 0,8 s |
| CAMILLY / ALMEIDA | scroll | linhas se afastam ±18% para os lados; a cena esmaece | scrub 0,6 |
| Partículas | scroll / mouse | morph entre formas; rotação com o mouse | amortecido |
| Cena de projeto | scroll (presa) | clip-path `inset(26% 32%)` → `inset(0)`; imagem 1,35 → 1; letras do título; blocos de texto em sequência | scrub 0,7 |
| Grade dos 15 | filtro | blocos entram com fade + subida (stagger 0,04 s) | 0,5 s |
| Bloco da grade | hover | imagem 1 → 1,04; sublinhado cresce; + gira | 0,7 s / 0,3 s |
| Painel do projeto | clique | sobe com fade; Esc ou clique fora fecha | 0,45 s |
| O que vem junto | scroll (presa) | trilho horizontal + barra de progresso | scrub 0,6 |
| E-mail do contato | hover | sublinhado Barrento cresce da esquerda | 0,4 s |

## Abertura em filme: a placa ESP32 (substitui o hero e a história separados)

Inspirada nos sites "scroll que roda como vídeo" (referência: reel do polanaeem.tech, em que um croissant gira, explode em migalhas e ganha etiquetas). Aqui o objeto é uma **placa ESP32 em 3D**, ligada ao trabalho dela com IoT (WAVE, Rio Seguro). Ela é modelada só com geometria em Three.js, com reflexos de estúdio (RoomEnvironment) e brilho (bloom).

- A seção tem 720vh e a tela fica presa: o scroll é a linha do tempo do vídeo, com uma barra de progresso no rodapé.
- **Hero (0–13%):** CAMILLY em cima, ALMEIDA embaixo, a placa flutuando entre os dois.
- **Processo (17–31%):** a placa desmonta em camadas (módulo, USB, botões e componentes sobem; pinos descem) e faíscas douradas se espalham. Etiquetas com linha fina apontam para o ESP32 e para os pinos.
- **Código (39–53%):** a placa remonta, a câmera aproxima e as trilhas douradas acendem em sequência. Etiqueta no USB.
- **Resultado (60–73%):** vista de cima, pulso de luz e LED aceso. Etiqueta na antena.
- **Destaques (80–100%):** Medalha Diamante, 2º lugar 2025, 2º lugar 2024 e 15 projetos entram um a um sobre a placa.
- Os textos entram e saem com subida, fade e desfoque (0,04 da linha do tempo). Um degradê escuro embaixo e uma sombra suave garantem a leitura.
- No celular, a câmera fica mais longe e só aparecem as etiquetas que não cobrem o texto.

## Transições de cena e acabamento (refinamento "30% mais cinematográfico")

- **Corte de cena entre seções:** cada seção principal entra como um novo plano. O quadro abre de um recorte arredondado (`inset(9% 5% 0 5% round 32px)`) até a tela inteira, e o conteúdo cresce de 0,94 para 1. O fundo do "projetor" é Negro, por isso as bordas escuras aparecem durante o corte.
- **Hero:** o nome é medido e ajustado para ocupar a largura inteira da tela, limitado pela altura. As letras entram com subida e leve rotação (stagger 0,045 s). No scroll, o fundo 3D desce mais devagar e o bloco de texto sobe mais rápido (parallax em três camadas).
- **Títulos de seção:** entram letra por letra quando aparecem (subida + rotação de 6°, stagger 0,025 s, 0,8 s).
- **Parallax sutil:** imagens da grade (±6%), imagens das cenas de projeto (±4% dentro do quadro) e linhas da experiência em ritmos diferentes.
- **Granulação de filme:** textura de ruído bem leve (7%) por cima de tudo, parada com movimento reduzido.

`prefers-reduced-motion`: sem loader, sem parallax, sem pin; partículas paradas; tudo visível.
