'use client';

import React from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

export const CTA: React.FC = () => {
  const { data: session } = useSession();
  const ctaLink = session ? '/board' : '/login';

  return (
    <section className="relative py-32 bg-[#0a0a0a] overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Main Content */}
        <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-3xl p-12 md:p-16 border border-purple-500/20 backdrop-blur-sm">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
            Pronto para transformar
            <br />
            sua produtividade?
          </h2>
          
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Junte-se a milhares de equipes que já estão trabalhando de forma mais inteligente com o Todo Work
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Link
              href={ctaLink}
              className="group px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white text-lg rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105"
            >
              Começar gratuitamente
              <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <button className="px-10 py-5 bg-white/10 hover:bg-white/20 text-white text-lg rounded-xl font-semibold transition-all duration-300 border border-white/20 hover:border-white/30">
              Agendar demonstração
            </button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-8 pt-8 border-t border-white/10">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">10k+</div>
              <div className="text-sm text-gray-400">Equipes ativas</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">99.9%</div>
              <div className="text-sm text-gray-400">Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">4.9/5</div>
              <div className="text-sm text-gray-400">Avaliação</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">24/7</div>
              <div className="text-sm text-gray-400">Suporte</div>
            </div>
          </div>
        </div>

        {/* Bottom Text */}
        <p className="text-gray-500 mt-8">
          Não precisa cartão de crédito • Cancele quando quiser • Suporte em português
        </p>
      </div>
    </section>
  );
};
