/**
 * ================================================================
 *  CONFIGURAÇÃO PRINCIPAL DO PORTFÓLIO
 *  Edite este arquivo para atualizar dados pessoais e links.
 *  Campos vazios ('') são ocultados automaticamente no site.
 * ================================================================
 */

export const profile = {
  name: 'Camilly Almeida',
  firstName: 'Camilly',
  role: 'Software Developer',
  // Título de impacto exibido no topo e na faixa de destaque
  tagline: 'Agente de Transformação Digital',
  statement:
    'Sou agente de transformação digital: transformo processos manuais em sistemas inteligentes — e sistemas em resultado.',
  // Palavras da frase que ganham destaque em azul
  statementHighlight: ['transformação', 'digital:', 'sistemas', 'inteligentes', 'resultado.'],
  avatar: 'avatar.webp',
  // Foto da seção "Sobre mim" (arquivo em public/). Deixe '' para ocultar.
  photo: 'camilly.webp',
  location: 'Manaus · AM',
  education: 'Engenharia da Computação',
  headline: 'Software Developer | Full Stack | Automation & AI',

  heroTitle: 'Transformando ideias em soluções inteligentes.',
  heroSubtitle:
    'Desenvolvedora de software apaixonada por tecnologia, automação e inteligência artificial. Desenvolvo soluções que conectam sistemas, otimizam processos e geram resultados.',

  links: {
    github: 'https://github.com/camilly8282',
    githubUser: 'camilly8282',
    linkedin: 'https://www.linkedin.com/in/camilly-vit%C3%B3ria-de-almeida-a36146305',
    email: 'camillyalmeida760@gmail.com',
  },

  // Destaques exibidos logo abaixo da abertura.
  highlights: [
    { value: '2+ anos', label: 'TOTVS · LG · Grupo Alemã' },
    { value: '15', label: 'projetos entregues' },
    { value: 'Medalha Diamante', label: 'Festival Reinvent LG' },
    { value: '2× 2º lugar', label: 'Semana de Engenharia' },
  ],

  // Texto da seção "Sobre mim" — um parágrafo por item.
  about: [
    'Meu trabalho começa antes do código: entender como um processo funciona de verdade, onde a informação se perde entre um setor e outro e qual etapa ainda depende de alguém copiando dados de um lugar para outro. É a partir desse diagnóstico que decido o que construir.',
    'Passei por ambientes bem diferentes — sistemas ERP e bancos de dados na TOTVS, Qualidade e NPI no chão de fábrica da LG e, hoje, desenvolvimento de sistemas e automação no Grupo Alemã. Essa combinação me deu uma visão completa: da consulta SQL que valida um dado até a aplicação web que o usuário final utiliza.',
    'Gosto de projetos que cruzam fronteiras: software com hardware, visão computacional com fluxo documental, dados de vários sistemas em um único painel. Curso Engenharia da Computação, sou técnica em Mecatrônica e sigo estudando inteligência artificial e IoT porque é onde vejo as soluções mais interessantes surgindo.',
  ],

  aboutTraits: [
    { label: 'Diagnóstico antes da solução', text: 'Mapeio o processo e o problema real antes de escolher a tecnologia.' },
    { label: 'Visão de ponta a ponta', text: 'Banco de dados, back-end, front-end e integração entre sistemas.' },
    { label: 'Indústria e dados', text: 'Experiência em ambiente fabril, Qualidade e NPI, com dados e automação.' },
    { label: 'Inglês', text: 'Inglês em formação na Wizard by Pearson, usado em apresentações de projetos na LG.' },
  ],
}

export const navItems = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'stack', label: 'Stack' },
  { id: 'contato', label: 'Contato' },
]

export const experience = [
  {
    company: 'Grupo Alemã',
    area: 'Desenvolvedora de Sistemas Júnior',
    period: 'Ago 2026 — atual',
    current: true,
    summary:
      'Desenvolvimento de sistemas, automações e integrações para os setores Financeiro, Marketing, RH e Suprimentos.',
    highlights: [
      'Automação de notas fiscais com OCR, visão computacional e assinatura com reconhecimento facial — eliminando a digitação manual.',
      'Portal Interno em Django integrando Suprimentos, Contabilidade e Financeiro, com auditoria e rastreabilidade.',
      'Integrações via APIs e Google Apps Script que atualizam planilhas e relatórios automaticamente.',
      'Dashboards em Power BI com indicadores, chamados e prioridades por setor.',
      'Web APIs REST em .NET Core e Java/Spring Boot integradas ao ERP Senior.',
      'Git, GitLab CI/CD, testes automatizados e code review em times Scrum.',
    ],
    tags: ['Django', 'Python', '.NET Core', 'React', 'Angular', 'Power BI', 'OCR', 'GitLab CI/CD'],
  },
  {
    company: 'LG Electronics',
    area: 'Desenvolvedora Fullstack · Qualidade / NPI',
    period: 'Set 2025 — Ago 2026',
    summary:
      'Digitalização de processos industriais em Qualidade e NPI, com sistemas web, automação e análise de dados no chão de fábrica.',
    highlights: [
      'Parts Collection System, desenvolvido de ponta a ponta — Medalha Diamante no Festival Reinvent LG.',
      'Leitura automática de etiquetas de TVs com Power Automate, eliminando a digitação manual nos relatórios.',
      'Acompanhamento de testes de TVs e monitores e monitoramento de não conformidades (NCR) com Python e Power BI.',
      'Sistemas de produção e qualidade com visão computacional (TensorFlow/OpenCV).',
      'Automações RPA com Python e BotCity.',
      'Apresentação de projetos para Engenharia e Qualidade, inclusive em inglês técnico.',
    ],
    tags: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Power Automate', 'Power BI', 'Python', 'BotCity'],
  },
  {
    company: 'TOTVS',
    area: 'Estagiária de Análise de Dados e ERP',
    period: 'Ago 2024 — Set 2025',
    summary:
      'Dados e sistemas ERP para clientes de grande porte: consultas, relatórios gerenciais e parametrização.',
    highlights: [
      'Queries avançadas e stored procedures em SQL Server, Oracle e MySQL.',
      'Relatórios gerenciais e indicadores em TOTVS RM, Protheus e Winthor.',
      'Rotinas de ETL para grandes volumes de dados.',
      'Consultoria técnica, suporte e parametrização do ERP.',
    ],
    tags: ['SQL Server', 'Oracle', 'MySQL', 'ETL', 'TOTVS RM', 'Protheus'],
  },
]

/**
 * Stack: cada grupo tem um ícone (ver Icons.jsx) e uma cor de destaque.
 * A sigla de cada tecnologia vem de TECH_ABBR (src/components/Stack.jsx).
 */
export const stack = [
  { group: 'Linguagens', icon: 'code', color: '#4d9bff', items: ['Python', 'JavaScript', 'TypeScript', 'C#', 'Java', 'SQL', 'Kotlin', 'C'] },
  { group: 'Front-end', icon: 'monitor', color: '#22d3ee', items: ['React', 'Angular', 'Vite', 'HTML', 'CSS/SCSS'] },
  { group: 'Back-end', icon: 'server', color: '#2dd4bf', items: ['Node.js', 'Express', 'Django', '.NET Core', 'Spring Boot', 'APIs REST'] },
  { group: 'Banco de dados', icon: 'database', color: '#f5b83d', items: ['SQL Server', 'Oracle', 'PostgreSQL', 'MySQL', 'MongoDB', 'Firebase', 'Supabase', 'Prisma'] },
  { group: 'Power Platform e dados', icon: 'chart', color: '#facc15', items: ['Power BI', 'Power Automate', 'Power Apps', 'Excel', 'ETL'] },
  { group: 'Automação', icon: 'bolt', color: '#fb923c', items: ['Python', 'BotCity (RPA)', 'Google Apps Script', 'Power Automate'] },
  { group: 'DevOps', icon: 'branch', color: '#f87171', items: ['Git', 'GitHub', 'GitLab CI/CD', 'Docker', 'Nginx', 'Linux', 'Jest'] },
  { group: 'IA e IoT', icon: 'cpu', color: '#38bdf8', items: ['Machine Learning', 'TensorFlow', 'PyTorch', 'OpenCV', 'OCR', 'Visão computacional', 'ESP32'] },
  { group: 'ERP', icon: 'building', color: '#93a4c8', items: ['TOTVS RM', 'Protheus', 'Winthor', 'Senior'] },
]
