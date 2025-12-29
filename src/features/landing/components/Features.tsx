'use client';

import React from 'react';
import { 
  RocketLaunchIcon,
  ChartBarIcon,
  BoltIcon,
  ShieldCheckIcon,
  UsersIcon,
  SparklesIcon 
} from '@heroicons/react/24/outline';

const features = [
  {
    icon: RocketLaunchIcon,
    title: 'Produtividade Máxima',
    description: 'Organize tarefas, projetos e equipes em um único lugar. Visualize tudo com boards Kanban intuitivos.',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: ChartBarIcon,
    title: 'Analytics Avançado',
    description: 'Acompanhe métricas em tempo real e tome decisões baseadas em dados concretos.',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: BoltIcon,
    title: 'Automação Inteligente',
    description: 'Automatize tarefas repetitivas e foque no que realmente importa para seu negócio.',
    gradient: 'from-orange-500 to-yellow-500',
  },
  {
    icon: ShieldCheckIcon,
    title: 'Segurança Garantida',
    description: 'Seus dados protegidos com criptografia de ponta e backups automáticos diários.',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    icon: UsersIcon,
    title: 'Colaboração em Tempo Real',
    description: 'Trabalhe junto com sua equipe, compartilhe ideias e mantenha todos alinhados.',
    gradient: 'from-indigo-500 to-purple-500',
  },
  {
    icon: SparklesIcon,
    title: 'IA Integrada',
    description: 'Assistente inteligente que sugere otimizações e ajuda a priorizar tarefas.',
    gradient: 'from-pink-500 to-rose-500',
  },
];

export const Features: React.FC = () => {
  return (
    <section className="relative py-32 bg-[#0a0a0a]">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e1e1e_1px,transparent_1px),linear-gradient(to_bottom,#1e1e1e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)] opacity-20"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Recursos que impulsionam
            <br />
            sua produtividade
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Tudo que você precisa para gerenciar projetos de forma eficiente e profissional
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-b from-[#1e1e1e] to-[#1a1a1a] rounded-2xl p-8 border border-gray-800 hover:border-gray-700 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/10"
            >
              {/* Icon */}
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.gradient} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-white mb-3 group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>

              {/* Hover Glow Effect */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300 -z-10`}></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <p className="text-gray-400 mb-4">E muito mais recursos incríveis</p>
          <button className="text-purple-400 hover:text-purple-300 font-semibold flex items-center gap-2 mx-auto group">
            Ver todos os recursos
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </div>
      </div>
    </section>
  );
};
