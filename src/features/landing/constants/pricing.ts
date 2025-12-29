export interface PricingPlan {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  cta: string;
  highlighted: boolean;
  badge?: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Starter',
    price: 'Grátis',
    description: 'Perfeito para começar',
    features: [
      'Até 3 projetos',
      '5 membros da equipe',
      '1GB de armazenamento',
      'Suporte por email',
      'Board Kanban básico',
    ],
    cta: 'Começar grátis',
    highlighted: false,
  },
  {
    name: 'Professional',
    price: 'R$ 29',
    period: '/mês',
    description: 'Para equipes em crescimento',
    features: [
      'Projetos ilimitados',
      '20 membros da equipe',
      '50GB de armazenamento',
      'Suporte prioritário',
      'Analytics avançado',
      'Automações',
      'Integrações',
    ],
    cta: 'Começar teste grátis',
    highlighted: true,
    badge: 'Mais Popular',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Para grandes organizações',
    features: [
      'Tudo do Professional',
      'Membros ilimitados',
      'Armazenamento ilimitado',
      'Suporte 24/7',
      'SLA garantido',
      'Onboarding dedicado',
      'API personalizada',
    ],
    cta: 'Falar com vendas',
    highlighted: false,
  },
];
