export const SITE_CONFIG = {
  name: 'Todo Work',
  description: 'Plataforma completa de gerenciamento de projetos',
  url: 'https://todowork.com',
  ogImage: 'https://todowork.com/og.jpg',
  links: {
    twitter: 'https://twitter.com/todowork',
    github: 'https://github.com/todowork',
    linkedin: 'https://linkedin.com/company/todowork',
  },
  contact: {
    email: 'contato@todowork.com',
    phone: '+55 (11) 9999-9999',
    address: 'São Paulo, Brasil',
  },
} as const;

export const SEO_CONFIG = {
  defaultTitle: 'Todo Work - Project Management Platform',
  titleTemplate: '%s | Todo Work',
  defaultDescription: 'A plataforma completa de gerenciamento de projetos que sua equipe precisa. Simples, poderosa e feita para resultados.',
  keywords: [
    'gerenciamento de projetos',
    'kanban',
    'produtividade',
    'gestão de tarefas',
    'colaboração',
    'todo list',
  ],
} as const;
