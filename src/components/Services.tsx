'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code, 
  Smartphone, 
  Cloud, 
  Shield, 
  Database, 
  Zap,
  ArrowRight
} from 'lucide-react';
import { Button } from './ui/button';

export const Services: React.FC = () => {
  const services = [
    {
      icon: Code,
      title: 'Desenvolvimento Web',
      description: 'Sites e aplicações web modernas, responsivas e otimizadas para performance.',
      features: ['React/Next.js', 'Node.js', 'TypeScript', 'SEO Otimizado'],
      color: 'from-blue-500 to-purple-600',
    },
    {
      icon: Smartphone,
      title: 'Aplicativos Mobile',
      description: 'Apps nativos e híbridos para iOS e Android com UX/UI excepcional.',
      features: ['React Native', 'Flutter', 'Design Responsivo', 'App Store'],
      color: 'from-purple-500 to-pink-600',
    },
    {
      icon: Cloud,
      title: 'Soluções em Nuvem',
      description: 'Infraestrutura escalável e segura na nuvem para seu negócio.',
      features: ['AWS', 'Docker', 'Kubernetes', 'CI/CD'],
      color: 'from-green-500 to-teal-600',
    },
    {
      icon: Shield,
      title: 'Segurança Digital',
      description: 'Proteção avançada de dados e sistemas contra ameaças digitais.',
      features: ['Criptografia', 'Backup', 'Monitoramento', 'Compliance'],
      color: 'from-red-500 to-orange-600',
    },
    {
      icon: Database,
      title: 'Banco de Dados',
      description: 'Modelagem e otimização de bancos de dados para alta performance.',
      features: ['PostgreSQL', 'MongoDB', 'Redis', 'Otimização'],
      color: 'from-indigo-500 to-blue-600',
    },
    {
      icon: Zap,
      title: 'Automação',
      description: 'Automatização de processos para aumentar a eficiência operacional.',
      features: ['RPA', 'APIs', 'Integração', 'Workflows'],
      color: 'from-yellow-500 to-red-600',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-slate-900 via-[#0b1120] to-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gray-900">Nossos</span>{' '}
            <span className="text-gradient">Serviços</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Oferecemos soluções tecnológicas completas para impulsionar seu negócio no mundo digital
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group bg-slate-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-700"
            >
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                {service.title}
              </h3>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature, featureIndex) => (
                    <span
                      key={featureIndex}
                      className="px-3 py-1 bg-slate-700 text-gray-100 rounded-full text-sm font-medium"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
              
              <Button
                variant="ghost"
                className="group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors duration-300"
              >
                Saiba Mais
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-16"
        >
          <Button size="lg" className="group">
            Ver Todos os Serviços
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}; 