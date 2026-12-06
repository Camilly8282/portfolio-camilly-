/**
 * Os 5 projetos em destaque, na ordem em que aparecem.
 * problem / solution / result: escritos a partir dos dados reais em projects.js — sem métricas inventadas.
 * shape: forma que as partículas 3D assumem quando o projeto está ativo.
 */
export const featured = [
  {
    id: 'parts-collection',
    shape: 'lattice',
    problem: 'Peças circulavam entre filiais e áreas da fábrica sem um controle central. Saber onde cada peça estava, e em que etapa, dependia de perguntar.',
    solution: 'Um sistema web que concebi e construí sozinha, do banco à interface: PostgreSQL, API em Node.js com TypeScript e front em React, com mapa da distribuição por estado.',
    result: 'Rastreabilidade centralizada entre filiais e a Medalha Diamante no Festival Reinvent LG.',
  },
  {
    id: 'notas-fiscais',
    shape: 'sheets',
    problem: 'Cada nota fiscal era recebida, lida, digitada, encaminhada para validação e aprovada à mão, com controles paralelos.',
    solution: 'OCR e visão computacional extraem os dados, o fluxo encaminha a nota aos setores, integra ao ERP Senior e fecha com assinatura por reconhecimento facial.',
    result: 'Fim da digitação manual das notas e trilha de auditoria completa, da captura à assinatura.',
  },
  {
    id: 'wave',
    shape: 'wave',
    problem: 'Máquinas industriais costumam dar sinais sonoros antes de falhar. Sem escuta contínua, a manutenção acaba sendo corretiva.',
    solution: 'Sensores acústicos ligados a um ESP32 captam o som, modelos de machine learning procuram anomalias e um dashboard mostra o estado de cada equipamento.',
    result: 'Protótipo funcional de manutenção preditiva e 2º lugar na Semana de Engenharia 2025.',
  },
  {
    id: 'caica',
    shape: 'leaf',
    problem: 'Reconhecer uma planta medicinal da Amazônia exige conhecimento especializado, e um erro pode levar a uso inadequado.',
    solution: 'Um app Android que processa a foto da folha com OpenCV e classifica a planta com um modelo em TensorFlow, com dados no Firebase.',
    result: 'Identificação em tempo real, no celular, e 2º lugar na Semana de Engenharia 2024.',
  },
  {
    id: 'petzin',
    shape: 'rings',
    problem: 'Um hotel de pets controlava reservas em planilha, sem garantir a lotação dos canis nem evitar duas reservas ao mesmo tempo.',
    solution: 'API em Node.js, TypeScript, Express e Prisma com arquitetura em camadas, trava de concorrência no PostgreSQL e front em React, tudo em Docker Compose.',
    result: 'Regras de negócio cobertas por testes com Jest e Supertest, e o sistema sobe inteiro com um comando. Código aberto no GitHub.',
  },
]
