/**
 * CONFIGURAÇÃO PRINCIPAL DO PORTFÓLIO
 * Campos vazios ('') são ocultados no site.
 */
export const profile = {
  name: 'Camilly Almeida',
  firstName: 'Camilly',
  lastName: 'Almeida',
  brand: 'camilly.dev',
  role: 'Software Developer',
  headline: 'Software Developer | Full Stack | Automation & AI',
  location: 'Manaus, AM',
  currentRole: 'Desenvolvedora de Sistemas Júnior no Grupo Alemã',
  photo: 'camilly.webp',
  avatar: 'avatar.webp',

  heroTitle: 'Eu entendo o processo antes do código.',

  links: {
    email: 'camillyalmeida760@gmail.com',
    github: 'https://github.com/camilly8282',
    githubLabel: 'github.com/camilly8282',
    linkedin: 'https://www.linkedin.com/in/camilly-vit%C3%B3ria-de-almeida-a36146305',
    // WhatsApp: só números, com DDI e DDD. Ex.: '5592999999999'. Vazio = botão oculto.
    whatsapp: '5592995206946',
    whatsappMessage: 'Oi, Camilly! Vi seu portfólio e quero conversar.',
  },
}

/** História "do processo ao código — e de volta ao resultado". É uma sequência real, por isso numerada. */
export const story = [
  {
    key: 'processo',
    title: 'Processo',
    text: 'Antes de abrir o editor, vou até quem faz o trabalho. Mapeio onde a informação se perde entre um setor e outro, e qual etapa ainda depende de alguém copiando dados de um lugar para outro.',
  },
  {
    key: 'codigo',
    title: 'Código',
    text: 'Só então escolho a tecnologia. Banco, API, interface e integração: da consulta SQL que valida um dado até a tela que a pessoa usa no dia a dia.',
  },
  {
    key: 'resultado',
    title: 'Resultado',
    text: 'E volto ao processo para ver o que mudou: nota fiscal sem digitação, peça rastreada entre filiais, relatório que se atualiza sozinho.',
  },
]

export const experience = [
  {
    company: 'Grupo Alemã',
    role: 'Desenvolvedora de Sistemas Júnior',
    period: 'Ago 2026 — atual',
    summary: 'Sistemas, automações e integrações para Financeiro, Marketing, RH e Suprimentos.',
    highlights: [
      'Automação de notas fiscais com OCR, visão computacional e assinatura por reconhecimento facial.',
      'Portal Interno em Django que integra Suprimentos, Contabilidade e Financeiro.',
      'Web APIs REST em .NET Core e Spring Boot integradas ao ERP Senior; dashboards em Power BI.',
    ],
  },
  {
    company: 'LG Electronics',
    role: 'Desenvolvedora Fullstack, Qualidade e NPI',
    period: 'Set 2025 — Ago 2026',
    summary: 'Digitalização de processos industriais no chão de fábrica, com sistemas web, automação e dados.',
    highlights: [
      'Parts Collection System, de ponta a ponta, premiado com a Medalha Diamante no Festival Reinvent LG.',
      'Leitura automática de etiquetas de TVs com Power Automate e monitoramento de não conformidades.',
      'Sistemas de produção e qualidade com visão computacional e automações RPA com BotCity.',
    ],
  },
  {
    company: 'TOTVS',
    role: 'Estagiária de Análise de Dados e ERP',
    period: 'Ago 2024 — Set 2025',
    summary: 'Dados e ERP para clientes de grande porte: consultas, relatórios gerenciais e parametrização.',
    highlights: [
      'Queries avançadas e stored procedures em SQL Server, Oracle e MySQL.',
      'Relatórios e indicadores em TOTVS RM, Protheus e Winthor, com rotinas de ETL.',
    ],
  },
]

/** "O que vem junto": o que eu trago além do código. Cada item é uma cena do scroll horizontal. */
export const traits = [
  { title: 'Diagnóstico antes da solução', text: 'Mapeio o processo e o problema real antes de escolher a tecnologia.' },
  { title: 'Visão de ponta a ponta', text: 'Banco de dados, back-end, front-end e integração entre sistemas.' },
  { title: 'Indústria e dados', text: 'Experiência em ambiente fabril, Qualidade e NPI, com dados e automação.' },
  { title: 'Inglês', text: 'Inglês em formação na Wizard by Pearson, usado em apresentações de projetos na LG.' },
]

/** Stack enxuta: só o que uso de verdade no dia a dia. */
export const stack = [
  { group: 'Linguagens', items: ['Python', 'TypeScript', 'JavaScript', 'C#', 'SQL'] },
  { group: 'Web', items: ['React', 'Angular', 'Node.js', 'Django', '.NET Core'] },
  { group: 'Dados', items: ['SQL Server', 'PostgreSQL', 'Oracle', 'Power BI'] },
  { group: 'Automação e IA', items: ['Power Automate', 'BotCity', 'OpenCV', 'TensorFlow', 'ESP32'] },
]
