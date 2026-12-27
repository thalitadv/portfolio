export type StackItem = {
  name: string;
  category: string;
  description: string;
  level: "Experiência prática" | "Projetos e estudos";
};

export const stackItems: StackItem[] = [
  {
    name: "Python",
    category: "Back-end & Automação",
    description: "Utilizo Python no desenvolvimento de soluções, scripts e automações, além de projetos pessoais e provas de conceito.",
    level: "Experiência prática",
  },
  {
    name: "React",
    category: "Front-end",
    description: "Utilizo React para construir interfaces e componentes de aplicações web, trabalhando em conjunto com TypeScript.",
    level: "Experiência prática",
  },
  {
    name: "TypeScript",
    category: "Front-end",
    description: "Utilizo tipagem estática para estruturar componentes e tornar o desenvolvimento de interfaces mais previsível.",
    level: "Experiência prática",
  },
  {
    name: "JavaScript",
    category: "Front-end",
    description: "Conhecimentos utilizados na construção de interfaces e no desenvolvimento web.",
    level: "Experiência prática",
  },
  {
    name: "HTML & CSS",
    category: "Front-end",
    description: "Estruturação e estilização de páginas, componentes e interfaces responsivas.",
    level: "Experiência prática",
  },
  {
    name: "APIs REST",
    category: "Integração",
    description: "Integração entre aplicações e serviços por meio de APIs REST.",
    level: "Experiência prática",
  },
  {
    name: "Docker",
    category: "DevOps & Infraestrutura",
    description: "Utilização de containers como parte de fluxos de desenvolvimento e atividades relacionadas à infraestrutura.",
    level: "Experiência prática",
  },
  {
    name: "Kubernetes",
    category: "DevOps & Infraestrutura",
    description: "Contato com configuração e manutenção de aplicações em ambientes Kubernetes, utilizando procedimentos acompanhados e permissões controladas.",
    level: "Experiência prática",
  },
  {
    name: "Helm",
    category: "DevOps & Infraestrutura",
    description: "Utilização de charts e arquivos values para configuração e gerenciamento de aplicações em Kubernetes.",
    level: "Experiência prática",
  },
  {
    name: "Linux",
    category: "Sistemas operacionais",
    description: "Utilização de terminal e ferramentas Linux em atividades de desenvolvimento e infraestrutura.",
    level: "Experiência prática",
  },
  {
    name: "HashiCorp Vault",
    category: "Segurança",
    description: "Conhecimentos sobre gerenciamento de secrets e integração com aplicações e infraestrutura.",
    level: "Experiência prática",
  },
  {
    name: "Traefik",
    category: "DevOps & Infraestrutura",
    description: "Contato com configurações de proxy reverso e roteamento de aplicações.",
    level: "Experiência prática",
  },
  {
    name: "Git & GitHub",
    category: "Ferramentas",
    description: "Versionamento de código, organização de repositórios e colaboração em projetos.",
    level: "Experiência prática",
  },
  {
    name: "SQL",
    category: "Banco de dados",
    description: "Conhecimentos de bancos relacionais e consultas SQL.",
    level: "Experiência prática",
  },
];

export const categories = [
  "Todas",
  "Front-end",
  "Back-end & Automação",
  "DevOps & Infraestrutura",
  "Segurança",
  "Sistemas operacionais",
  "Integração",
  "Banco de dados",
  "Ferramentas",
];