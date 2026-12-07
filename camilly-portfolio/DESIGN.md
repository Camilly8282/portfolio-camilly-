# DESIGN.md: camilly.dev, versão imersiva

Portfólio de Camilly Almeida, Software Developer | Full Stack | Automation & AI, de Manaus.
O site é **um lugar que você atravessa**: o scroll é ao mesmo tempo a linha do tempo de um vídeo e os passos de quem anda por dentro de um espaço.

Referências de **padrão** (não de layout, texto ou marca): trionn.com (tipografia gigante e ritmo), pasqua.it (camadas e parallax), palmo.co.in (cenas presas), e o portfólio da Marina (@nerdigest): só a ideia de imersão e profundidade, sem o tema de metrô.

## Conceito: entrar na placa

A imersão é própria: **você entra dentro do sistema que ela constrói.**

1. Do lado de fora, uma placa ESP32 flutua entre CAMILLY e ALMEIDA (o hero).
2. Com o scroll, a placa desmonta, as trilhas acendem e ela remonta (Processo → Código → Resultado).
3. A câmera **mergulha no chip**: a tela inteira vira luz quente e você está do lado de dentro.
4. Lá dentro há um **corredor de trilhas douradas** que segue em profundidade. Cada seção do site é uma **sala**, marcada por um **portal** (moldura de luz). Passar de uma seção para outra é atravessar um portal.

Nenhum metrô, estação ou placa de sinalização: o vocabulário é o da eletrônica (trilhas, pads, chip, sinal).

## Paleta (só escura, com uma cor quente de destaque)

| Nome | Hex | Uso |
|---|---|---|
| Negro | `#1C1612` | fundo de tudo (marrom-chá do Rio Negro, não preto neutro) |
| Negro profundo | `#120E0B` | neblina do corredor, fundo dos painéis |
| Barrento | `#B4865A` | luz secundária, portais distantes, linhas |
| Ouro | `#D9B48C` | trilhas acesas, destaques, estado ativo (AA sobre Negro) |
| Espuma | `#F4F1EC` | texto principal |
| Areia | `#E6E1D8` | texto secundário (a 70–85%) |

Sem roxo, sem azul, sem gradiente decorativo. O único "gradiente" é luz: vinheta, neblina e o brilho do bloom.

## Tipografia

- **Bricolage Grotesque** (variável, peso 700–800): display. Nomes, títulos de seção e números grandes. Tracking −0,045 a −0,06 em, entrelinha 0,8–0,9.
- **Instrument Sans** (variável): corpo, legendas, botões. 16–20 px, entrelinha 1,55, linhas ≤ 68 caracteres.
- Escala: 14 · 16 · 18 · 20 · 24 · 40 · 64 · 104 · até a largura total da tela (o nome é **medido e ajustado** para ocupar a largura sem cortar, inclusive no loader do celular).
- Sem caixa alta em rótulos pequenos, sem palavra isolada colorida, sem fonte mono.

## Grid e espaçamento

- 12 colunas; gutter 24 px (16 px no celular); margem lateral `clamp(20px, 4vw, 64px)`.
- Escala de espaço de 8 px: 8 · 16 · 24 · 40 · 64 · 104 · 168. Seções com `clamp(104px, 16vh, 200px)` de respiro vertical.
- Tudo alinhado à esquerda; algumas linhas espelhadas à direita para dar ritmo (ALMEIDA, "Código").
- Blocos de leitura com no máximo 7 colunas.

## Tom de voz

Primeira pessoa, direto, concreto. O texto diz o problema, o que foi construído e o que mudou, sempre com fatos reais. Nenhum número inventado e nenhuma captura de tela inventada: as imagens dos projetos são **visuais conceituais** e aparecem rotuladas assim.

## Estrutura (cenas)

| # | Cena | Lugar | O que acontece |
|---|---|---|---|
| 0 | **Loader** | antes da porta | CAMILLY / ALMEIDA ajustado à largura + contador 0→100. A tela "abre" como uma porta em perspectiva. |
| 1 | **Hero** | fora da placa | CAMILLY em cima, ALMEIDA embaixo; a placa ESP32 em WebGL fica **na faixa livre entre os dois nomes**, com margem garantida (medida no DOM). Parallax em 5 camadas. |
| 2 | **Processo → Código → Resultado** | a placa | Cena presa (seção fixa). Desmonta, acende as trilhas, remonta. Etiquetas com linha apontam para as partes. Destaques reais entram sobre a placa. |
| 3 | **Mergulho** | a entrada | A câmera atravessa o chip; flash de luz quente; o corredor aparece. |
| 4 | **Projetos em destaque** | sala 1 | 5 cenas presas. Imagem conceitual com **tilt 3D e brilho** que segue o mouse (no celular, o tilt segue o scroll). |
| 5 | **Todos os 15** | sala 2 | Grade filtrável com ritmo editorial; o filtro reorganiza os blocos com animação de layout. |
| 6 | **Experiência** | sala 3 | Grupo Alemã, LG, TOTVS em linha do tempo; camadas em velocidades diferentes. |
| 7 | **O que vem junto** | sala 4 | Cena presa com trilho horizontal. **Revelação com o mouse**: uma lanterna revela o desenho de circuito por trás. O texto é sempre legível, parado ou não. |
| 8 | **Stack** | sala 5 | 4 grupos. |
| 9 | **Contato** | a saída | E-mail gigante, GitHub, LinkedIn e o botão de WhatsApp com o número real que ela informou. |

## Profundidade e navegação ("atravessar cenas")

- **Corredor 3D fixo** (React Three Fiber) atrás das salas 1–5 e da saída: trilhas douradas no chão, nas paredes e no teto correndo para o fundo, pads e partículas de poeira de luz, neblina escura para dar distância.
- A posição da câmera no corredor é ligada ao scroll da página (GSAP ScrollTrigger com scrub). Cada seção tem um **portal** numa profundidade; quando o topo da seção chega ao topo da tela, a câmera está cruzando o portal dela.
- O conteúdo HTML de cada sala **vem do fundo** (escala 0,86, desfoque) e, ao sair, **passa pela câmera** (escala 1,08, some): parece que você anda e o conteúdo fica para trás.
- Um indicador fixo à direita mostra a sala atual (Placa, Destaques, Projetos, Experiência, O que vem junto, Stack, Contato) e permite pular para qualquer uma.

## Animações e responsabilidades

| Ferramenta | Usada para |
|---|---|
| **GSAP + ScrollTrigger** | só o que é ligado ao scroll: parallax com scrub, seções fixas (placa, destaques, O que vem junto) e a câmera do corredor |
| **Lenis** | scroll suave, sincronizado com o ticker do GSAP |
| **Framer Motion** | entradas (letra por letra, blocos ao aparecer), micro-interações (botões magnéticos, filtro com animação de layout, painel do projeto, tilt com brilho, lanterna) |
| **Three.js / R3F** | placa ESP32 e corredor |

| Elemento | Gatilho | Comportamento | Tempo |
|---|---|---|---|
| Loader | carregamento | contador 0→100; nome ajustado à largura; a tela gira para trás em perspectiva e some | 1,5 s + 0,8 s |
| Nome do hero | fim do loader | letras sobem com leve rotação (stagger 0,045 s) | 0,8 s |
| Hero (camadas) | scroll | CAMILLY sobe ×1,0, ALMEIDA ×0,6, frase ×1,6, foto ×1,3, placa com escala própria | scrub |
| Hero (camadas) | mouse | cada camada desloca com fator diferente (3–18 px); no celular, sem mouse, só o scroll move as camadas | spring |
| Placa | scroll (seção fixa) | desmonta, aproxima, acende, remonta, mergulha no chip | scrub |
| Portais / corredor | scroll | câmera avança em Z; portal da seção atual acende | scrub |
| Entrada de sala | scroll | conteúdo de escala 0,86 → 1 com desfoque 8 → 0; saída para 1,08 | scrub |
| Títulos | ao aparecer | letra por letra (Framer Motion, 0,6 s, stagger 0,025 s) | 0,6 s |
| Tilt das imagens | mouse | até 10° em X/Y, brilho radial segue o cursor, sombra se desloca | spring |
| Tilt (celular) | scroll | inclinação de −6° a 6° conforme a imagem cruza a tela; brilho fixo | scrub |
| Filtro da grade | clique | blocos se reorganizam com layout animation | 0,5 s |
| Painel do projeto | clique | sobe com fade e escala 0,96 → 1 | 0,4 s |
| Lanterna | mouse | círculo de 220 px revela o circuito; sem mouse, ela percorre o trilho sozinha | spring |
| Botões | hover | magnéticos (até 10 px) | spring |

## Regras de qualidade

- `prefers-reduced-motion`: sem loader, sem câmera em movimento, sem parallax, sem tilt; tudo empilhado e legível.
- Celular: nada depende de hover. Tilt segue o scroll, a lanterna anda sozinha, o corredor roda sem bloom e com menos partículas.
- O nome nunca corta: é medido e ajustado à largura disponível (hero e loader).
- A placa nunca encosta no título: é posicionada e escalada para caber na faixa livre entre CAMILLY e ALMEIDA, com 8% de margem.
- Texto da revelação: legível sem interação (contraste AA no estado parado).
- Sem cards idênticos, sem emoji como ícone, sem gradiente roxo/azul.

## Sobre os componentes do 21st.dev

O 21st.dev não é acessível a partir do ambiente onde o site foi construído. Os padrões equivalentes (cartão com tilt e brilho, botão magnético, lanterna/spotlight) foram escritos à mão com Framer Motion, no mesmo espírito, e estão em `components/fx/`.

## Projetos como cases (para recrutadores)

Cada projeto em destaque é lido em 5 segundos, sempre nesta ordem:

1. **Título grande** (com o selo de prêmio, quando existe)
2. **Problema**, em 1 frase
3. **Meu papel**, em 1 frase (quando o papel exato no time não está documentado, o texto descreve o que o projeto entrega, sem afirmar que foi feito sozinha)
4. **Resultado**, em 1 frase e em destaque (barra lateral em ouro); sem número inventado: onde não há métrica real, o impacto vem em palavras
5. **Stack em selos**, só com as tecnologias já registradas no projeto
6. **Botão do GitHub**, só onde há repositório público (PetzIn)

Ordem: do mais forte para o menos forte (Parts Collection, Notas Fiscais, WAVE, CAIÇA, PetzIn). A grade dos 15 segue a mesma ordem e o mesmo padrão em versão compacta: imagem, título, 1 frase de impacto, selos e GitHub quando houver.

**Imagens:** mockups das telas de cada projeto (o que o sistema faz: rastreio de peças, leitura da nota, monitoramento acústico, identificação da planta, reserva de canis...), no visual do portfólio, dentro de notebook ou celular, com a mesma luz e o mesmo fundo. Dados fictícios e nenhuma métrica de resultado nas telas. Cada imagem leva o selo "Mockup conceitual, dados fictícios" (e "sem telas públicas" nos corporativos). No Rio Seguro, a capa usa a tela e a foto reais do protótipo, com o selo "Tela e protótipo reais". Gerador em `tools/visuais/`.
