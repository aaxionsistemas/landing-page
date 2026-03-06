'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import Image from 'next/image';

export const About: React.FC = () => {
  const benefits = [
    'Mapeamento de processos completo',
    'Implantação e customização de ERP',
    'Treinamento e suporte especializado',
    'Integrações com e-commerce, BI e automação',
  ];

  return (
    <section id="about" className="py-24 bg-slate-950/90">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-10">
        {/* texto */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex-1"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Consultoria ERP
          </h2>
          <p className="text-lg text-gray-300 mb-8 leading-relaxed">
            Somos especialistas em implantar, otimizar e manter sistemas ERP que elevam a eficiência da sua empresa.
            Atuamos desde o diagnóstico até o suporte contínuo, garantindo retorno sobre investimento e escalabilidade.
          </p>
          <ul className="space-y-4 mb-8">
            {benefits.map((item, idx) => (
              <li key={idx} className="flex items-start text-gray-300">
                <CheckCircle className="w-5 h-5 text-primary-500 mt-1 mr-3" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
        {/* imagem/ilustração placeholder */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex-1 w-full h-72 md:h-96 bg-gradient-to-br from-primary-700 to-secondary-700 rounded-3xl shadow-primary relative overflow-hidden"
        >
          <Image src="/erp.png" alt="Ilustração ERP" fill className="object-cover opacity-90" />
        </motion.div>
      </div>
    </section>
  );
}; 