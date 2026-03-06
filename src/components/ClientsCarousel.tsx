'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

// Imagens de placeholder em public/clients/...
const logos = [
  '/clients/client1.png',
  '/clients/client2.png',
  '/clients/client3.png',
  '/clients/client4.png',
  '/clients/client5.png',
  '/clients/client6.png',
];

export const ClientsCarousel: React.FC = () => {
  return (
    <section className="py-16 bg-slate-950/80 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-xl font-semibold text-gray-400 mb-8 uppercase tracking-widest">
          Clientes que confiam em nós
        </h2>

        {/* faixa animada */}
        <div className="relative w-full">
          <motion.div
            className="flex gap-14"
            initial={{ x: 0 }}
            animate={{ x: ['0%', '-100%'] }}
            transition={{ repeat: Infinity, ease: 'linear', duration: 20 }}
          >
            {[...logos, ...logos].map((src, idx) => (
              <div key={idx} className="shrink-0 opacity-70 hover:opacity-100 transition-opacity duration-300">
                <Image src={src} alt="Logo cliente" width={140} height={60} />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}; 