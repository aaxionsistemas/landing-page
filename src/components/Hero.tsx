'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Users } from 'lucide-react';

export const Hero: React.FC = () => {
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

  const floatingAnimation = {
    y: [-10, 10, -10],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: 'easeInOut' as const,
    },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pb-24 md:pb-0">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(24,144,255,0.35)_0%,rgba(11,17,32,0.8)_45%),radial-gradient(ellipse_at_bottom_right,rgba(139,92,246,0.55)_0%,rgba(11,17,32,0.85)_65%),radial-gradient(ellipse_at_top_right,rgba(139,92,246,0.4)_0%,transparent_60%)]"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={floatingAnimation}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-primary-200 to-secondary-200 rounded-full mix-blend-multiply filter blur-xl opacity-70"
        />
        <motion.div
          animate={floatingAnimation}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="absolute top-40 right-10 w-72 h-72 bg-gradient-to-r from-secondary-200 to-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-70"
          style={{ animationDelay: '2s' }}
        />
        <motion.div
          animate={floatingAnimation}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-72 h-72 bg-gradient-to-r from-primary-300 to-secondary-300 rounded-full mix-blend-multiply filter blur-xl opacity-70"
          style={{ animationDelay: '4s' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 md:pt-24">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center text-white"
        >
          {/* Main Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-7xl font-bold mb-8"
          >
            <span className="text-white">Potencialize sua</span>
            <br />
            <span className="text-gradient">Gestão com ERP</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto"
          >
            Somos especialistas em consultoria e implantação de sistemas ERP personalizados, 
            integrando processos, dados e pessoas para elevar a eficiência e acelerar resultados da sua empresa.
          </motion.p>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6 md:mt-8 max-w-4xl mx-auto"
          >
            {[
              { icon: Users, value: '100+', label: 'Clientes Satisfeitos' },
              { icon: Zap, value: '500+', label: 'Projetos Entregues' },
              { icon: Shield, value: '99.9%', label: 'Uptime Garantido' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center p-6 bg-slate-800/60 backdrop-blur-sm rounded-xl shadow-lg"
              >
                <stat.icon className="w-8 h-8 text-primary-500 mb-2" />
                <div className="text-3xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-gray-600 text-center">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block"
      >
        <motion.div
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-6 h-10 border-2 border-primary-300 rounded-full flex justify-center"
        >
          <div className="w-1 h-3 bg-primary-500 rounded-full mt-2"></div>
        </motion.div>
      </motion.div>
    </section>
  );
}; 