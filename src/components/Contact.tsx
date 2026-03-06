'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { loadSlim } from 'tsparticles-slim';
import Particles from 'react-tsparticles';
import { Check, Loader2 } from 'lucide-react';

export const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
    };
    setSending(true);
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      setSubmitted(true);
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 bg-slate-950 overflow-hidden">
      {/* Partículas de fundo */}
      <Particles
        className="absolute inset-0 -z-10"
        init={loadSlim}
        options={{
          fullScreen: false,
          background: { color: 'transparent' },
          fpsLimit: 60,
          interactivity: {
            events: {
              onHover: { enable: true, mode: 'repulse' },
              resize: true,
            },
            modes: {
              repulse: { distance: 100, duration: 0.4 },
            },
          },
          particles: {
            color: { value: '#1890ff' },
            links: {
              color: '#8b5cf6',
              distance: 120,
              enable: true,
              opacity: 0.4,
              width: 1,
            },
            collisions: { enable: false },
            move: {
              direction: 'none',
              enable: true,
              outModes: 'bounce',
              random: false,
              speed: 1,
              straight: false,
            },
            number: { density: { enable: true, area: 800 }, value: 60 },
            opacity: { value: 0.4 },
            shape: { type: 'circle' },
            size: { value: { min: 1, max: 3 } },
          },
          detectRetina: true,
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-start">

        {/* Informações */}
        <div className="text-left flex flex-col gap-6 order-1 md:order-2">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Fale com nossos especialistas</h2>
          <p className="text-gray-300 text-sm md:text-base">
            Estamos prontos para entender suas necessidades, demonstrar nossas soluções e construir o melhor caminho de implantação ERP para o seu negócio.
          </p>
          <ul className="space-y-3 text-gray-300 text-sm md:text-base">
            <li className="flex items-start gap-2"><span className="text-primary-400">•</span> Diagnóstico gratuito do seu ambiente atual</li>
            <li className="flex items-start gap-2"><span className="text-primary-400">•</span> Roadmap personalizado de implantação</li>
            <li className="flex items-start gap-2"><span className="text-primary-400">•</span> Suporte dedicado durante todo o projeto</li>
          </ul>
          <div className="text-gray-400 mt-2 text-sm md:text-base">
            <p><strong>Email:</strong> contato@axionsistemas.com.br</p>
            <p><strong>WhatsApp:</strong> +55 (11) 94794-0110</p>
          </div>
        </div>

        {/* Formulário */}
        {sending ? (
          <div className="flex flex-col items-center justify-center bg-gradient-to-r from-primary-400 via-secondary-400 to-primary-500 bg-[length:300%_300%] animate-gradient-x text-white rounded-2xl p-10 w-full shadow-lg order-2 md:order-1">
            <Loader2 className="w-10 h-10 animate-spin mb-4" />
            Enviando...
          </div>
        ) : submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative overflow-hidden rounded-2xl p-10 flex flex-col items-center shadow-lg bg-gradient-to-r from-primary-400 via-secondary-400 to-primary-500 bg-[length:300%_300%] animate-gradient-x text-white order-2 md:order-1 md:col-span-1"
          >
            <Check className="w-10 h-10 mb-4" />
            Mensagem enviada com sucesso!
          </motion.div>
        ) : (
         <div className="border-trace order-2 md:order-1">
          <form onSubmit={handleSubmit} className="w-full bg-slate-800/80 p-8 rounded-2xl shadow-lg flex flex-col gap-6 md:col-span-1">
            <input
              type="text"
              required
              placeholder="Nome"
              name="name"
              className="w-full px-4 py-3 rounded-lg bg-transparent border-2 border-slate-700 placeholder-gray-400 text-gray-200 focus:outline-none focus:border-primary-500"
            />
            <input
              type="email"
              required
              placeholder="E-mail"
              name="email"
              className="w-full px-4 py-3 rounded-lg bg-transparent border-2 border-slate-700 placeholder-gray-400 text-gray-200 focus:outline-none focus:border-primary-500 md:col-span-2"
            />
            <textarea
              required
              placeholder="Mensagem"
              rows={5}
              name="message"
              className="w-full px-4 py-3 rounded-lg bg-transparent border-2 border-slate-700 placeholder-gray-400 text-gray-200 focus:outline-none focus:border-primary-500"
            />
            <div className="md:col-span-2 flex justify-center">
              <Button
                size="md"
                variant="ghost"
                type="submit"
                className="!p-0 !bg-transparent !border-none !shadow-none text-primary-400 hover:text-primary-300"
              >
                Enviar Mensagem
              </Button>
            </div>
          </form>
         </div>
        )}
      </div>
    </section>
  );
}; 