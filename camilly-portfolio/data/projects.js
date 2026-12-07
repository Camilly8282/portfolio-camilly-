/**
 * ================================================================
 *  PROJETOS
 *  - categories: usadas pelo filtro (ver CATEGORIES abaixo)
 *  - visual: ilustração do card (document, portal, wave, sensor, leaf,
 *            chart, tv, parts, bot, chat, pet, alert)
 *  - nodes: rótulos curtos usados pela ilustração "portal" (opcional)
 *  - flow: etapas do diagrama de arquitetura desenhado no modal
 *  - images: [{ src: 'projetos/arquivo.webp', alt: 'descrição' }]
 *            coloque os arquivos em public/projetos/ — a 1ª imagem vira a capa do card.
 *            As telas atuais são ILUSTRATIVAS (dados fictícios); troque pelos prints reais quando puder.
 *  - real: true na imagem que for print/foto real (as demais aparecem como ilustrativas)
 *  - repo / demo: deixe '' quando não houver link público
 *  - award: prêmio ou reconhecimento (opcional)
 *  Campos vazios são ocultados no site.
 * ================================================================
 */

import { ORDER, IMPACT } from './cases'

export const CATEGORIES = ['Todos', 'Desenvolvimento Web', 'Mobile', 'Inteligência Artificial', 'Automação', 'Dados', 'Indústria', 'IoT']

const list = [
  {
    id: 'parts-collection',
    title: 'Parts Collection System',
    subtitle: 'Rastreabilidade de peças entre filiais',
    org: 'LG Electronics',
    award: 'Medalha Diamante — Festival Reinvent LG',
    categories: ['Desenvolvimento Web', 'Indústria'],
    visual: 'parts',
    summary:
      'Sistema full stack concebido e desenvolvido de forma autônoma, de ponta a ponta, para rastreabilidade e controle de peças entre filiais. Reconhecido com a Medalha Diamante no Festival Reinvent LG.',
    problem:
      'Peças circulam entre filiais e áreas da fábrica. Sem um controle centralizado, fica difícil saber onde cada peça está e em que etapa se encontra.',
    goal:
      'Centralizar o controle e a rastreabilidade das peças entre as filiais em um único sistema web.',
    description:
      'Concebi e desenvolvi o sistema sozinha, do banco de dados à interface: modelagem em PostgreSQL, API em Node.js com TypeScript e front-end em React.',
    flow: [
      { title: 'Registro', detail: 'Entrada da peça' },
      { title: 'API Node.js', detail: 'Regras e validações' },
      { title: 'PostgreSQL', detail: 'Supabase' },
      { title: 'Rastreio', detail: 'Movimentação entre filiais' },
      { title: 'Consulta', detail: 'Painel e mapa por estado' },
    ],
    features: [
      'Rastreabilidade de peças entre filiais.',
      'Mapa com a distribuição das peças por estado.',
      'Controle centralizado das movimentações.',
      'Desenvolvimento autônomo de ponta a ponta.',
      'Reconhecido com a Medalha Diamante no Festival Reinvent LG.',
    ],
    tech: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Supabase'],
    images: [
      { src: 'projetos/parts-collection-1.webp', alt: 'Painel de rastreabilidade com movimentações entre filiais' },
      { src: 'projetos/parts-collection-3.webp', alt: 'Mapa com a distribuição das peças por estado' },
      { src: 'projetos/parts-collection-2.webp', alt: 'Detalhe da peça com linha do tempo de rastreio' },
    ],
    repo: '',
    demo: '',
    confidential: true,
  },
  {
    id: 'notas-fiscais',
    title: 'Automação Inteligente de Notas Fiscais',
    org: 'Grupo Alemã',
    categories: ['Automação', 'Inteligência Artificial'],
    visual: 'document',
    summary:
      'Leitura de notas por OCR e visão computacional, validação pelos setores e assinatura eletrônica com reconhecimento facial — eliminando a digitação manual e garantindo trilha de auditoria completa.',
    problem:
      'O fluxo de notas fiscais envolve receber o documento, identificar suas informações, encaminhá-lo aos setores responsáveis pela validação e registrar a aprovação — etapas que, quando manuais, dependem de digitação e de controle paralelo.',
    goal:
      'Automatizar o fluxo documental de ponta a ponta: da captura do documento à assinatura digital, com identificação automática de informações, validação pelos setores e integração ao ERP.',
    description:
      'Solução de automação para digitalização e processamento de notas fiscais, integrando captura de documentos, OCR, identificação de informações, encaminhamento para validação dos setores responsáveis, integração ao ERP Senior e assinatura digital com reconhecimento facial.',
    flow: [
      { title: 'Captura', detail: 'Digitalização do documento' },
      { title: 'OCR', detail: 'Extração de texto' },
      { title: 'Identificação', detail: 'Visão computacional' },
      { title: 'Validação', detail: 'Setores responsáveis' },
      { title: 'Assinatura', detail: 'Reconhecimento facial' },
    ],
    features: [
      'OCR e visão computacional para extração de informações.',
      'Integração com o ERP Senior via Web APIs REST.',
      'Encaminhamento para validação dos setores responsáveis.',
      'Assinatura eletrônica com reconhecimento facial.',
      'Trilha de auditoria completa.',
    ],
    tech: ['OCR', 'Visão computacional', 'Reconhecimento facial', 'Web APIs REST', 'ERP Senior'],
    images: [
      { src: 'projetos/notas-fiscais-1.webp', alt: 'Leitura da nota por OCR e validação pelos setores' },
      { src: 'projetos/notas-fiscais-2.webp', alt: 'Assinatura com reconhecimento facial e trilha de auditoria' },
    ],
    repo: '',
    demo: '',
    confidential: true,
  },
  {
    id: 'etiquetas',
    title: 'Automação da Leitura de Etiquetas de TVs',
    org: 'LG Electronics',
    categories: ['Automação', 'Indústria'],
    visual: 'tv',
    summary:
      'Solução que identifica automaticamente as informações das etiquetas de televisores e preenche os relatórios — eliminando a digitação manual no processo de Qualidade.',
    problem:
      'No processo de Qualidade, as informações das etiquetas dos televisores eram transcritas manualmente para os relatórios, uma atividade repetitiva e sujeita a erro de digitação.',
    goal:
      'Ler automaticamente as informações das etiquetas e preencher os relatórios sem digitação manual.',
    description:
      'Automação desenvolvida com Power Automate para identificar as informações das etiquetas de TVs e preencher os relatórios de Qualidade automaticamente.',
    flow: [
      { title: 'Etiqueta', detail: 'Leitura da TV' },
      { title: 'Power Automate', detail: 'Identificação' },
      { title: 'Extração', detail: 'Dados da etiqueta' },
      { title: 'Relatório', detail: 'Preenchimento automático' },
    ],
    features: [
      'Identificação automática das informações das etiquetas.',
      'Preenchimento automático dos relatórios.',
      'Eliminação da digitação manual no processo de Qualidade.',
    ],
    tech: ['Power Automate'],
    images: [
      { src: 'projetos/etiquetas-1.webp', alt: 'Etiqueta lida automaticamente e relatório preenchido' },
    ],
    repo: '',
    demo: '',
    confidential: true,
  },
  {
    id: 'testes-tvs',
    title: 'Acompanhamento de Testes de TVs e Monitores',
    org: 'LG Electronics',
    categories: ['Desenvolvimento Web', 'Indústria'],
    visual: 'chart',
    summary:
      'Monitoramento de modelos, fases e resultados de testes de TVs e monitores — dando visibilidade ao andamento dos produtos para Qualidade e NPI.',
    problem:
      'Os testes de novos produtos passam por várias fases, com muitos modelos ao mesmo tempo. Sem um acompanhamento centralizado, é difícil saber em que fase cada modelo está e quais foram os resultados.',
    goal:
      'Dar às áreas de Qualidade e NPI uma visão única dos modelos em teste, suas fases e seus resultados.',
    description:
      'Sistema web para monitoramento de modelos, fases e resultados de testes de TVs e monitores, desenvolvido com a mesma stack do Parts Collection System.',
    flow: [
      { title: 'Modelos', detail: 'Cadastro dos produtos' },
      { title: 'Fases', detail: 'Etapas de teste' },
      { title: 'Resultados', detail: 'Registro por fase' },
      { title: 'Painel', detail: 'Visão para Qualidade e NPI' },
    ],
    features: [
      'Monitoramento de modelos em teste.',
      'Acompanhamento de fases e resultados.',
      'Visibilidade do andamento dos produtos para Qualidade e NPI.',
    ],
    tech: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Supabase'],
    images: [
      { src: 'projetos/testes-tvs-1.webp', alt: 'Modelos por fase de teste e resultados da semana' },
    ],
    repo: '',
    demo: '',
    confidential: true,
  },
  {
    id: 'ncr',
    title: 'Monitoramento de Não Conformidades (NCR)',
    org: 'LG Electronics',
    categories: ['Dados', 'Indústria'],
    visual: 'alert',
    summary:
      'Sistema de monitoramento e análise dos dados de não conformidades da empresa — dando à Qualidade visibilidade das ocorrências para análise e tomada de decisão.',
    problem:
      'As não conformidades geram muitos dados. Sem consolidação e análise, fica difícil enxergar padrões e priorizar ações de correção.',
    goal:
      'Monitorar os dados de não conformidades e transformá-los em análises visuais para a área de Qualidade.',
    description:
      'Sistema que monitora os dados das não conformidades da empresa, com tratamento dos dados em Python e análise em Power BI.',
    flow: [
      { title: 'Dados de NCR', detail: 'Ocorrências' },
      { title: 'Python', detail: 'Tratamento' },
      { title: 'Power BI', detail: 'Análise' },
      { title: 'Qualidade', detail: 'Tomada de decisão' },
    ],
    features: [
      'Monitoramento dos dados de não conformidades.',
      'Tratamento de dados com Python.',
      'Análise e visualização em Power BI.',
    ],
    tech: ['Python', 'Power BI'],
    images: [
      { src: 'projetos/ncr-1.webp', alt: 'Painel analítico de não conformidades' },
    ],
    repo: '',
    demo: '',
    confidential: true,
  },
  {
    id: 'producao-qualidade',
    title: 'Sistemas de Produção e Qualidade',
    org: 'LG Electronics',
    categories: ['Desenvolvimento Web', 'Inteligência Artificial', 'Indústria'],
    visual: 'line',
    summary:
      'Seis sistemas web para monitoramento de produção e inspeção de qualidade no chão de fábrica, com visão computacional aplicada à inspeção.',
    problem:
      'O chão de fábrica gera informações de produção e qualidade o tempo todo. Sem sistemas próprios, o acompanhamento fica disperso e a inspeção depende só do olho humano.',
    goal:
      'Digitalizar os controles de produção e qualidade e apoiar a inspeção com análise automática de imagens.',
    description:
      'Conjunto de seis sistemas web para o ambiente fabril, cobrindo monitoramento de produção e inspeção de qualidade, com visão computacional (TensorFlow/OpenCV) na inspeção.',
    flow: [
      { title: 'Linha', detail: 'Dados de produção' },
      { title: 'Imagens', detail: 'Inspeção' },
      { title: 'Visão comp.', detail: 'TensorFlow / OpenCV' },
      { title: 'Banco', detail: 'Oracle / MongoDB' },
      { title: 'Painéis', detail: 'Produção e qualidade' },
    ],
    features: [
      'Monitoramento de produção.',
      'Inspeção de qualidade com visão computacional.',
      'Centralização do acompanhamento das áreas de produção e qualidade.',
    ],
    tech: ['React', 'Node.js', 'TensorFlow', 'OpenCV', 'Oracle', 'MongoDB'],
    images: [
      { src: 'projetos/producao-qualidade-1.webp', alt: 'Inspeção visual com visão computacional na linha' },
    ],
    repo: '',
    demo: '',
    confidential: true,
  },
  {
    id: 'rpa',
    title: 'Automações RPA',
    org: 'LG Electronics',
    categories: ['Automação', 'Indústria'],
    visual: 'bot',
    summary:
      'Identificação de tarefas manuais repetitivas nas áreas de produção e criação de robôs de automação — liberando as equipes para atividades de maior valor.',
    problem:
      'Áreas de produção executavam tarefas manuais e repetitivas em sistemas, consumindo tempo das equipes.',
    goal: 'Identificar oportunidades de RPA e automatizar essas tarefas.',
    description:
      'Levantamento de oportunidades de automação e desenvolvimento de robôs com Python e BotCity, em apoio às iniciativas de Pesquisa e Desenvolvimento.',
    flow: [
      { title: 'Mapeamento', detail: 'Tarefas manuais' },
      { title: 'Requisitos', detail: 'Análise' },
      { title: 'Robô', detail: 'Python + BotCity' },
      { title: 'Execução', detail: 'Rotina automatizada' },
    ],
    features: [
      'Identificação de oportunidades de RPA.',
      'Análise de requisitos.',
      'Desenvolvimento de automações com Python e BotCity.',
    ],
    tech: ['Python', 'BotCity', 'RPA'],
    images: [
      { src: 'projetos/rpa-1.webp', alt: 'Central de robôs com log de execução' },
    ],
    repo: '',
    demo: '',
    confidential: true,
  },
  {
    id: 'portal-interno',
    title: 'Portal Interno Empresarial',
    org: 'Grupo Alemã',
    categories: ['Desenvolvimento Web'],
    visual: 'portal',
    nodes: ['SUP', 'CTB', 'FIN', 'RH'],
    summary:
      'Plataforma em Django que integra Suprimentos, Contabilidade e Financeiro, com controles internos, auditoria e assinatura eletrônica — tornando o fluxo entre os setores digital e rastreável.',
    problem:
      'Setores como Suprimentos, Contabilidade e Financeiro trocam informações constantemente. Sem uma plataforma comum, o controle se dispersa e fica difícil rastrear em que etapa cada processo está.',
    goal:
      'Centralizar processos internos em uma plataforma web única, com controle, auditoria e rastreabilidade das informações.',
    description:
      'Plataforma interna em Django integrando Suprimentos, Contabilidade e Financeiro, com controles internos, auditoria, assinatura eletrônica e recursos de OCR e reconhecimento facial.',
    flow: [
      { title: 'Suprimentos', detail: 'Origem do processo' },
      { title: 'Portal Django', detail: 'Plataforma central' },
      { title: 'Contabilidade', detail: 'Etapa do fluxo' },
      { title: 'Financeiro', detail: 'Etapa do fluxo' },
    ],
    features: [
      'Integração entre setores.',
      'Controles internos e auditoria.',
      'Assinatura eletrônica, OCR e reconhecimento facial.',
      'Rastreabilidade e digitalização de processos.',
    ],
    tech: ['Django', 'Python', 'MongoDB'],
    images: [
      { src: 'projetos/portal-interno-1.webp', alt: 'Início do portal com aprovações e auditoria' },
    ],
    repo: '',
    demo: '',
    confidential: true,
  },
  {
    id: 'integracao-dados',
    title: 'Integração de Sistemas e Dados',
    org: 'Grupo Alemã',
    categories: ['Automação', 'Dados'],
    visual: 'portal',
    nodes: ['ERP', 'API', 'XLS', 'BI'],
    summary:
      'Automação que obtém informações do sistema empresarial via APIs e alimenta planilhas e relatórios automaticamente — sem consolidação manual.',
    problem:
      'Relatórios e planilhas dependiam de dados copiados manualmente do sistema empresarial, consumindo tempo e atrasando as informações.',
    goal: 'Conectar o sistema empresarial às planilhas e relatórios para que se atualizem sozinhos.',
    description:
      'Integrações com APIs e Google Apps Script que buscam dados do ERP e alimentam planilhas, relatórios e dashboards automaticamente.',
    flow: [
      { title: 'ERP', detail: 'Sistema empresarial' },
      { title: 'APIs', detail: 'Coleta dos dados' },
      { title: 'Apps Script', detail: 'Automação' },
      { title: 'Planilhas', detail: 'Atualização automática' },
    ],
    features: [
      'Integração via APIs REST.',
      'Automação com Google Apps Script e Python.',
      'Planilhas e relatórios atualizados automaticamente.',
    ],
    tech: ['Google Apps Script', 'APIs REST', 'Python', 'SQL'],
    images: [
      { src: 'projetos/integracao-dados-1.webp', alt: 'Planilha atualizada automaticamente via API' },
    ],
    repo: '',
    demo: '',
    confidential: true,
  },
  {
    id: 'dashboards',
    title: 'Dashboards Gerenciais',
    org: 'Grupo Alemã',
    categories: ['Dados'],
    visual: 'chart',
    summary:
      'Painéis de indicadores, chamados, responsáveis, prioridades e resultados por setor — dando aos gestores visibilidade do desempenho de cada área.',
    problem:
      'Gestores de diferentes setores precisavam acompanhar indicadores e chamados sem uma visão consolidada.',
    goal: 'Reunir os indicadores de cada setor em painéis visuais para acompanhamento gerencial.',
    description:
      'Dashboards em Power BI para acompanhamento de indicadores, chamados, responsáveis, prioridades e resultados por setor, atendendo Financeiro, Marketing, RH e Suprimentos.',
    flow: [
      { title: 'Fontes', detail: 'ERP e planilhas' },
      { title: 'SQL', detail: 'Consultas' },
      { title: 'Power BI', detail: 'Modelagem' },
      { title: 'Gestores', detail: 'Indicadores por setor' },
    ],
    features: [
      'Indicadores e resultados por setor.',
      'Acompanhamento de chamados, responsáveis e prioridades.',
      'Tomada de decisão orientada por dados.',
    ],
    tech: ['Power BI', 'SQL', 'Excel'],
    images: [
      { src: 'projetos/dashboards-1.webp', alt: 'Indicadores e chamados por setor' },
    ],
    repo: '',
    demo: '',
    confidential: true,
  },
  {
    id: 'mascote',
    title: 'Mascote Alemã — Assistente Virtual com IA',
    org: 'Grupo Alemã',
    categories: ['Inteligência Artificial'],
    visual: 'chat',
    summary:
      'Assistente com inteligência artificial integrado ao portal corporativo — um ponto de apoio para os colaboradores dentro do próprio portal.',
    problem: 'Colaboradores precisavam de um ponto de apoio rápido dentro do portal corporativo.',
    goal: 'Oferecer um assistente virtual com IA integrado ao portal.',
    description: 'Assistente virtual com inteligência artificial integrado ao portal corporativo do Grupo Alemã.',
    flow: [
      { title: 'Colaborador', detail: 'Pergunta' },
      { title: 'Portal', detail: 'Interface' },
      { title: 'IA', detail: 'Assistente' },
      { title: 'Resposta', detail: 'Apoio no portal' },
    ],
    features: ['Assistente virtual com IA.', 'Integrado ao portal corporativo.'],
    tech: ['Inteligência Artificial'],
    images: [
      { src: 'projetos/mascote-1.webp', alt: 'Assistente virtual aberto dentro do portal', cover: 'right 60%' },
    ],
    repo: '',
    demo: '',
    confidential: true,
  },
  {
    id: 'petzin',
    title: 'PetzIn',
    subtitle: 'Sistema de gestão para hotel de pets',
    categories: ['Desenvolvimento Web'],
    visual: 'pet',
    summary:
      'Sistema que substitui o controle em planilha de um hotel de pets: API REST e interface web com arquitetura em camadas, regras de negócio testadas e ambiente completo com Docker Compose.',
    problem:
      'O hotel controlava reservas, pets e donos em planilha, sem garantir regras como lotação dos canis e sem proteção contra reservas simultâneas.',
    goal:
      'Criar um sistema completo de reservas, com regras de negócio validadas, testes automatizados e controle de concorrência no banco.',
    description:
      'Backend em Node.js com TypeScript, Express e Prisma sobre PostgreSQL, com arquitetura em camadas (domínio, services, repositórios, HTTP) e frontend em React com Vite. Tudo sobe com Docker Compose, com o front servido por Nginx.',
    flow: [
      { title: 'React', detail: 'Interface' },
      { title: 'Express', detail: 'Rotas + Zod' },
      { title: 'Services', detail: 'Regras de negócio' },
      { title: 'Prisma', detail: 'Repositórios' },
      { title: 'PostgreSQL', detail: 'Trava de concorrência' },
    ],
    features: [
      'Reservas com verificação de lotação e disponibilidade de canis.',
      'Controle de concorrência com trava no PostgreSQL.',
      'Validação de entrada com Zod e erros padronizados.',
      'Testes automatizados com Jest e Supertest.',
      'Ambiente completo com Docker Compose e Nginx.',
    ],
    tech: ['Node.js', 'TypeScript', 'Express', 'Prisma', 'PostgreSQL', 'React', 'Vite', 'Jest', 'Docker Compose', 'Nginx'],
    images: [
      { src: 'projetos/petzin-1.webp', alt: 'Tela de nova reserva com disponibilidade dos canis' },
    ],
    repo: 'https://github.com/Camilly8282/petzin',
    demo: '',
  },
  {
    id: 'wave',
    title: 'WAVE',
    subtitle: 'Manutenção preditiva por análise acústica',
    award: '2º lugar — Semana de Engenharia 2025',
    categories: ['IoT', 'Inteligência Artificial', 'Indústria'],
    visual: 'wave',
    summary:
      'Sensores acústicos com ESP32 captam o som de equipamentos industriais e modelos de machine learning detectam anomalias — antecipando falhas antes da parada da máquina.',
    problem:
      'Falhas em máquinas industriais costumam emitir sinais antes de acontecer — inclusive sonoros. Sem monitoramento contínuo, esses sinais passam despercebidos e a manutenção acaba sendo corretiva.',
    goal:
      'Captar o som das máquinas, analisar os sinais acústicos com machine learning e sinalizar anomalias em um dashboard de monitoramento.',
    description:
      'Projeto de segurança industrial e manutenção preditiva por análise acústica e inteligência artificial.',
    flow: [
      { title: 'Sensores', detail: 'Captação sonora' },
      { title: 'ESP32', detail: 'Aquisição do sinal' },
      { title: 'Análise ML', detail: 'TensorFlow / PyTorch' },
      { title: 'Firebase', detail: 'Armazenamento' },
      { title: 'Dashboard', detail: 'Monitoramento' },
    ],
    features: [
      'Captação sonora com sensores conectados ao ESP32.',
      'Análise de sinais acústicos.',
      'Detecção de anomalias com machine learning.',
      'Dashboard de monitoramento.',
    ],
    tech: ['Python', 'ESP32', 'TensorFlow', 'PyTorch', 'Firebase'],
    images: [
      { src: 'projetos/wave-1.webp', alt: 'Monitoramento acústico com detecção de anomalia' },
    ],
    repo: '',
    demo: '',
  },
  {
    id: 'caica',
    title: 'CAIÇA',
    subtitle: 'Identificação de plantas medicinais da Amazônia',
    award: '2º lugar — Semana de Engenharia 2024',
    categories: ['Mobile', 'Inteligência Artificial'],
    visual: 'leaf',
    summary:
      'App Android que identifica plantas medicinais em tempo real com machine learning — tornando acessível uma identificação que exige conhecimento especializado.',
    problem:
      'Reconhecer uma planta medicinal exige conhecimento especializado, e uma identificação errada pode levar a uso inadequado.',
    goal:
      'Permitir a identificação de plantas medicinais a partir de uma imagem, com processamento de imagens e um modelo de IA treinado para a tarefa.',
    description:
      'Aplicativo desenvolvido com foco na identificação de plantas medicinais da Amazônia utilizando visão computacional.',
    flow: [
      { title: 'Imagem', detail: 'Captura no app' },
      { title: 'OpenCV', detail: 'Processamento' },
      { title: 'TensorFlow', detail: 'Classificação' },
      { title: 'Firebase', detail: 'Dados' },
      { title: 'Resultado', detail: 'Planta identificada' },
    ],
    features: [
      'Identificação em tempo real.',
      'Processamento de imagens com OpenCV.',
      'Classificação com TensorFlow.',
      'Integração com Firebase.',
    ],
    tech: ['Android Studio', 'Kotlin', 'Java', 'React', 'TensorFlow', 'OpenCV', 'Firebase'],
    images: [
      { src: 'projetos/caica-1.webp', alt: 'Captura da folha e resultado da identificação no app', cover: 'center' },
    ],
    repo: '',
    demo: '',
  },
  {
    id: 'rio-seguro',
    title: 'Rio Seguro',
    subtitle: 'App Android de monitoramento climático para navegação segura',
    categories: ['Mobile', 'IoT', 'Dados'],
    visual: 'sensor',
    summary:
      'Aplicativo Android ligado a uma estação IoT com ESP32 que mede temperatura, umidade, pressão, vento e chuva em tempo real — e avisa quando a navegação nos rios deixa de ser segura.',
    problem:
      'Condições climáticas mudam rápido e afetam diretamente a segurança da navegação nos rios da Amazônia. Decidir com informação desatualizada aumenta o risco.',
    goal:
      'Monitorar as condições climáticas em tempo real e transformar as leituras em alertas claros de segurança, direto no celular.',
    description:
      'Estação IoT montada com ESP32, anemômetro (vento), pluviômetro (chuva) e sensores de temperatura, umidade e pressão. As leituras vão para o Firebase em tempo real e aparecem no app Android com gráficos, limites de atenção e perigo e a situação da navegação.',
    flow: [
      { title: 'Sensores', detail: 'Vento · chuva · temp. · pressão' },
      { title: 'ESP32', detail: 'Leitura e envio' },
      { title: 'Firebase', detail: 'Tempo real' },
      { title: 'App Android', detail: 'Gráficos e leituras' },
      { title: 'Alertas', detail: 'Navegação segura ou não' },
    ],
    features: [
      'Estação com anemômetro, pluviômetro e sensores de temperatura, umidade e pressão.',
      'Monitoramento em tempo real pelo app Android.',
      'Gráficos com limites de atenção e perigo.',
      'Histórico das últimas leituras com a situação da navegação.',
      'Análise dos dados em Power BI.',
    ],
    tech: ['Android', 'ESP32', 'Firebase', 'Power BI', 'IoT'],
    images: [
      { src: 'projetos/rio-seguro-1.webp', alt: 'Telas do app: situação atual, gráficos e alertas', cover: 'center' },
      { src: 'projetos/rio-seguro-tela-real.webp', alt: 'Tela real do app: gráficos de vento e chuva e últimas leituras', real: true },
      { src: 'projetos/rio-seguro-prototipo.webp', alt: 'Protótipo real: ESP32 com anemômetro e pluviômetro', real: true },
    ],
    repo: '',
    demo: '',
  },
]

export const projects = list
  .sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id))
  .map((p, i) => ({
  ...p,
  number: String(i + 1).padStart(2, '0'),
  impact: IMPACT[p.id],
  // mockup conceitual das telas (dados fictícios); no Rio Seguro, tela e protótipo reais
  cover: `projetos/conceito/${p.id}.webp`,
  // rótulo de origem: empresa, ou o tipo do projeto quando não há empresa
  origin: p.org || (p.id === 'petzin' ? 'Projeto pessoal' : 'Projeto acadêmico'),
}))
