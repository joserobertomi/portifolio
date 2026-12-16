// Also the résumé weight that breaks ties between equal dates, heaviest first.
export const timelineCategories = [
  "Experiência",
  "Formação",
  "Conquistas",
] as const;

export interface TimelineEvent {
  category: (typeof timelineCategories)[number];
  date: string;
  title: string;
  institution: string;
  period?: string;
  /** Overrides the computed span, e.g. a degree counted in semesters. */
  duration?: string;
  description: string[];
}

// Order here doesn't matter: `timeline` below sorts it.
const events: TimelineEvent[] = [
  {
    category: "Experiência",
    date: "out. 2026",
    title: "Pesquisador voluntário",
    institution: "PMI Goiás Chapter",
    period: "out. 2026 – atual",
    description: [
      "Desde outubro de 2026, participo do PMI Goiás como pesquisador voluntário na área de ciência e tecnologia.",
    ],
  },
  {
    category: "Experiência",
    date: "jan. 2026",
    title: "Engenheiro de software",
    institution: "SADI · São Paulo, remoto",
    period: "jan. 2026 – atual",
    description: [
      "Na SADI, contribuo para uma plataforma educacional de visão computacional e inteligência artificial que acompanha mais de 240 mil estudantes. A plataforma transforma dados do ambiente escolar em informações que apoiam decisões pedagógicas.",
      "Atuo na evolução da arquitetura de microsserviços em nuvem, com foco em escala e confiabilidade, e na construção de pipelines distribuídos para processar os dados da plataforma.",
    ],
  },
  {
    category: "Experiência",
    date: "out. 2025",
    title: "Engenheiro de software",
    institution: "Instituto de Tecnologia Anexo Brasil · Goiânia, híbrido",
    period: "out. 2025 – atual",
    description: [
      "Atuo no desenvolvimento de novos produtos e na gestão de projetos de inovação, conectando objetivos de negócio, decisões técnicas e entregas.",
      "Trabalhei na SADI Indústria, com visão computacional e IoT para acompanhar ativos, colaboradores e o uso de EPIs, e no Transporte Inteligente, uma solução de localização e logística para a segurança de alunos no transporte escolar.",
      "Também montei um time de agentes de IA para planejamento de conteúdo, copywriting e acompanhamento de indicadores de marketing. No MedScript, participei de uma solução para apoiar médicos e facilitar a jornada do paciente.",
    ],
  },
  {
    category: "Formação",
    date: "mar. 2022",
    title: "Bacharelado em Ciência da Computação",
    institution: "Instituto Federal de Goiás",
    period: "mar. 2022 – dez. 2026",
    duration: "5 anos",
    description: [
      "Em março de 2022, iniciei o bacharelado em Ciência da Computação no IFG. A graduação reúne minha formação em programação, redes de computadores e bancos de dados às experiências de pesquisa e desenvolvimento de produtos.",
    ],
  },
  {
    category: "Conquistas",
    date: "nov. 2026",
    title: "3º lugar na Olimpíada Brasileira de IA Aplicada",
    institution: "Olimpíada Brasileira de IA Aplicada · Colégio Verum",
    description: [
      "Como mentor, levei a equipe do Colégio Verum ao 3º lugar da olimpíada, que começou com mais de 600 equipes inscritas. Cada integrante, eu incluído, recebeu R$ 6 mil e um intercâmbio de 30 dias no exterior.",
    ],
  },
  {
    category: "Experiência",
    date: "ago. 2026",
    title: "Mentor em IA",
    institution: "Colégio Verum",
    period: "ago. 2026 – nov. 2026",
    description: [
      "Orientei estudantes do Colégio Verum na Olimpíada Brasileira de IA Aplicada, que passou por uma etapa online e outra presencial. Ensinei lógica de programação em Python e conceitos de aprendizado de máquina e redes neurais, e apoiei a equipe na organização do trabalho e na construção das soluções.",
      "Na final, a equipe desenhou uma solução baseada em inteligência artificial para o Governo do Estado de Goiás e ficou em 3º lugar.",
    ],
  },
  {
    category: "Experiência",
    date: "abr. 2025",
    title: "Analista de automação",
    institution: "CDI Premium · Goiânia, presencial",
    period: "abr. 2025 – out. 2025",
    description: [
      "Desenvolvi automações para o financeiro com técnicas de RPA, web scraping e APIs. Tarefas recorrentes que levavam dias passaram a ser executadas em poucas horas.",
      "Projetei uma arquitetura para integrar e otimizar processos da clínica e um sistema de controle de contraste para apoiar a compra e a gestão de insumos. Também trabalhei com dados e indicadores para apoiar a gestão da operação.",
    ],
  },
  {
    category: "Experiência",
    date: "set. 2024",
    title: "Bolsista de pesquisa em IA",
    institution: "Instituto Federal de Goiás · Anápolis",
    period: "set. 2024 – ago. 2025",
    description: [
      "Desenvolvi um identificador de perdas na produção de leite a partir de perturbações nas curvas de lactação, em parceria com a pós-graduação em Inteligência Artificial do IFG.",
      "Estruturei o estudo pela metodologia KDD e tratei séries temporais com NumPy, SciPy e scikit-learn. Comparei métodos estatísticos e modelos de aprendizado de máquina para distinguir quedas persistentes das variações normais da produção.",
      "Estudei arquiteturas de redes neurais, incluindo MLPs e autoencoders, e aprofundei meus conhecimentos em aprendizado profundo com PyTorch.",
    ],
  },
  {
    category: "Experiência",
    date: "set. 2023",
    title: "Bolsista de pesquisa em robótica",
    institution: "Instituto Federal de Goiás · Anápolis",
    period: "set. 2023 – ago. 2024",
    description: [
      "Desenvolvi um protótipo de veículo autônomo que seguia uma pista modular por visão computacional, mesmo com reflexos e variações de luminosidade.",
      "Integrei Raspberry Pi, câmera e motores, programei a navegação com Python e OpenCV e usei detecção de bordas e um controlador simples para orientar o veículo. Construí o chassi com impressão 3D e organizei o projeto com Git.",
      "Os testes e a investigação de falhas de hardware e software aprofundaram meus conhecimentos em Linux, redes, robótica e IoT.",
    ],
  },
  {
    category: "Experiência",
    date: "jan. 2023",
    title: "Pesquisador voluntário",
    institution: "Instituto Federal de Goiás · Oficinas 4.0",
    period: "jan. 2023 – out. 2023",
    description: [
      "Participei do Oficinas 4.0, um projeto em parceria com a Prefeitura de Anápolis para criar uma plataforma inteligente de recomendação de vagas e candidatos. A ideia era usar IA para aproximar quem procurava emprego das empresas que precisavam contratar.",
      "Realizei testes e atividades de QA, validando funcionalidades e identificando falhas para orientar melhorias. Nesse período, aprofundei meus conhecimentos em modelos de linguagem e participei de cursos de gestão de projetos, programação, IA e Indústria 4.0.",
    ],
  },
  {
    category: "Formação",
    date: "set. 2022",
    title: "Inovação em uma equipe multidisciplinar",
    institution: "IFG · Lapassion em Rede – Metodologia Brampssol",
    period: "set. 2022 – dez. 2022",
    description: [
      "Como bolsista de intercâmbio, participei de um programa que reuniu estudantes do Brasil e de Portugal. Integrei a equipe do desafio de qualificação para a Indústria 4.0 da CANPACK, uma multinacional de origem polonesa.",
      "Aplicamos design thinking para pesquisar o problema, construir uma proposta e apresentá-la no Demoday. A experiência fortaleceu minha liderança, comunicação e colaboração. Em 2023, o programa recebeu o ouro na categoria Cidadania Global do Awards of Excellence da WFCP.",
    ],
  },
  {
    category: "Formação",
    date: "fev. 2015",
    title: "Curso de inglês",
    institution: "Cultura Inglesa",
    period: "fev. 2015 – dez. 2020",
    description: [
      "Estudei inglês na Cultura Inglesa de 2015 a 2020 e concluí o nível avançado.",
    ],
  },
  {
    category: "Conquistas",
    date: "dez. 2021",
    title: "Duas pratas na Olimpíada Brasileira de Robótica",
    institution: "Olimpíada Brasileira de Robótica",
    description: [
      "Na etapa estadual, conquistei a prata com minha equipe: programamos um robô em um ambiente virtual para seguir um percurso e resgatar vítimas simuladas. Foi nesse projeto que aprendi lógica de programação e a resolver desafios técnicos em equipe.",
      "Na etapa nacional, conquistei outra prata, desta vez em uma prova individual de conhecimentos em tecnologia.",
    ],
  },
];

export function filterTimeline(category: string) {
  return timeline.filter(
    (event) => category === "Tudo" || event.category === category,
  );
}

const months = [
  "jan.",
  "fev.",
  "mar.",
  "abr.",
  "mai.",
  "jun.",
  "jul.",
  "ago.",
  "set.",
  "out.",
  "nov.",
  "dez.",
];

// "out. 2025" -> months since year 0, so two dates subtract into a span.
function monthIndex(date: string) {
  const [month, year] = date.split(" ");
  const index = months.indexOf(month);
  if (index < 0) throw new Error(`Unknown month in "${date}"`);
  return Number(year) * 12 + index;
}

export function currentMonthIndex(now = new Date()) {
  return now.getFullYear() * 12 + now.getMonth();
}

// Side label: when it ended ("Atual" while ongoing) over when it started.
export function timelineRange({ period, date }: TimelineEvent) {
  if (!period) return { end: date };
  const [start, end] = period.split(" – ");
  return { start, end: end === "atual" ? "Atual" : end };
}

// Counts both the first and last month, like LinkedIn: set. 2024 – ago. 2025 is 1 ano.
export function timelineDuration(
  { period, duration }: TimelineEvent,
  now: number,
) {
  if (duration) return duration;
  if (!period) return undefined;
  const [start, end] = period.split(" – ");
  const total =
    (end === "atual" ? now : monthIndex(end)) - monthIndex(start) + 1;
  const years = Math.floor(total / 12);
  const rest = total % 12;
  const parts = [
    years && `${years} ${years === 1 ? "ano" : "anos"}`,
    rest && `${rest} ${rest === 1 ? "mês" : "meses"}`,
  ].filter(Boolean);
  return parts.join(" e ");
}

// "atual" ends after any real month, so ongoing items sort as the newest.
const ONGOING = Number.MAX_SAFE_INTEGER;

function endIndex({ period, date }: TimelineEvent) {
  const end = period?.split(" – ")[1] ?? date;
  return end === "atual" ? ONGOING : monthIndex(end);
}

function startIndex({ period, date }: TimelineEvent) {
  return monthIndex(period?.split(" – ")[0] ?? date);
}

const weight = (event: TimelineEvent) =>
  timelineCategories.indexOf(event.category);

// Most recently ended first (ongoing on top); equal ends go by résumé weight,
// then by start: longest-running first while ongoing, else most recent start.
export const timeline = events.sort(
  (a, b) =>
    endIndex(b) - endIndex(a) ||
    weight(a) - weight(b) ||
    (endIndex(a) === ONGOING
      ? startIndex(a) - startIndex(b)
      : startIndex(b) - startIndex(a)),
);
