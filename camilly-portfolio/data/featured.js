/**
 * Os 5 projetos em destaque, do mais forte para o menos forte.
 * Cada um é um case lido em 5 segundos: problema (1 frase), meu papel, resultado (1 frase) e stack.
 * Tudo vem dos fatos em projects.js: sem métricas inventadas. Onde não há número, o impacto está em palavras.
 * roleNote: quando o papel exato no time não está documentado, o texto descreve o que o projeto entrega
 * sem afirmar que foi feito sozinha.
 */
export const featured = [
  {
    id: 'parts-collection',
    problem: 'Sem controle central, era difícil saber onde cada peça estava entre as filiais e em que etapa.',
    role: 'Concebi e desenvolvi sozinha, de ponta a ponta: banco, API e interface.',
    result: 'Rastreabilidade centralizada num único sistema web e Medalha Diamante no Festival Reinvent LG.',
  },
  {
    id: 'notas-fiscais',
    problem: 'Cada nota fiscal dependia de digitação e de controles paralelos até ser validada e aprovada.',
    role: 'Desenvolvi a automação, da captura e leitura por OCR até a integração com o ERP Senior e a assinatura.',
    result: 'Fim da digitação manual das notas, com trilha de auditoria completa da captura à assinatura.',
  },
  {
    id: 'wave',
    problem: 'Sinais sonoros que antecedem falhas em máquinas passavam despercebidos e a manutenção era corretiva.',
    role: 'Desenvolvimento do protótipo: captação com sensores e ESP32, análise com machine learning e dashboard.',
    result: 'Anomalias sonoras sinalizadas num dashboard de monitoramento e 2º lugar na Semana de Engenharia 2025.',
  },
  {
    id: 'caica',
    problem: 'Reconhecer uma planta medicinal da Amazônia exige conhecimento especializado, e um erro pode levar a uso inadequado.',
    role: 'Desenvolvimento do app Android com processamento de imagem em OpenCV e classificação em TensorFlow.',
    result: 'Identificação da planta em tempo real, no celular, e 2º lugar na Semana de Engenharia 2024.',
  },
  {
    id: 'petzin',
    problem: 'O hotel controlava reservas em planilha, sem garantir a lotação dos canis nem evitar reservas simultâneas.',
    role: 'Projeto pessoal, feito de ponta a ponta: API em camadas, interface, testes e ambiente em Docker.',
    result: 'Lotação garantida por trava no banco, regras cobertas por testes e o sistema inteiro sobe com um comando.',
  },
]
