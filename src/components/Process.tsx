'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Map, ClipboardList, Settings, TrendingUp } from 'lucide-react';

export const Process: React.FC = () => {
  const steps = [
    {
      icon: Map,
      title: 'Diagnóstico',
      desc: 'Analisamos os processos atuais e definimos metas claras.',
    },
    {
      icon: ClipboardList,
      title: 'Planejamento',
      desc: 'Desenhamos a arquitetura do ERP alinhada ao seu negócio.',
    },
    {
      icon: Settings,
      title: 'Implementação',
      desc: 'Configuramos, personalizamos e integramos o sistema.',
    },
    {
      icon: TrendingUp,
      title: 'Suporte & Otimização',
      desc: 'Acompanhamento pós-go-live, melhorias contínuas e treinamento.',
    },
  ];

  return (
    <section id="process" className="py-24 bg-gradient-to-b from-slate-950 to-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Nosso Processo</h2>
        <p className="text-gray-300 max-w-2xl mx-auto mb-16">
          Metodologia ágil para implementação de ERP com foco em resultados rápidos e de alto impacto.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="flex flex-col items-center group"
            >
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-br from-primary-600 to-secondary-600 mb-6 shadow-primary transition-transform group-hover:scale-110 group-hover:shadow-neon">
                <step.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {step.title}
              </h3>
              <p className="text-gray-400 max-w-xs">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}; 