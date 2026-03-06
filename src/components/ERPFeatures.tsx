'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Banknote, Boxes, Users, ShoppingCart, LineChart } from 'lucide-react';

export const ERPFeatures: React.FC = () => {
  const modules = [
    {
      icon: Banknote,
      title: 'Financeiro',
      desc: 'Contas a pagar/receber, fluxo de caixa, conciliação bancária e relatórios em tempo real.'
    },
    {
      icon: Boxes,
      title: 'Estoque & Suprimentos',
      desc: 'Controle de inventário, curva ABC, compras e previsão de demanda.'
    },
    {
      icon: ShoppingCart,
      title: 'Vendas & Faturamento',
      desc: 'Pedidos, NF-e, integração com marketplace e cálculo de impostos automatizado.'
    },
    {
      icon: LineChart,
      title: 'BI & Dashboards',
      desc: 'Indicadores-chave, gráficos dinâmicos e insights para decisões estratégicas.'
    },
    {
      icon: Users,
      title: 'RH & Folha',
      desc: 'Gestão de pessoas, ponto eletrônico, benefícios e folha de pagamento integrada.'
    }
  ];

  return (
    <section id="erp" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Funcionalidades ERP</h2>
        <p className="text-gray-300 max-w-2xl mx-auto mb-16">
          Cobertura completa dos processos empresariais em um único sistema integrado.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {modules.map((m, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative group hover:-translate-y-2 transition-transform hover:shadow-neon rounded-2xl bg-slate-800 p-8 text-left"
            >
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-secondary-600 mb-6 shadow-primary transition-transform group-hover:scale-110">
                <m.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-white mb-3">{m.title}</h3>
              <p className="text-gray-300 leading-relaxed">{m.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}; 