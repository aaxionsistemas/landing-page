'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.documentElement.classList.add('overflow-hidden');
    } else {
      document.documentElement.classList.remove('overflow-hidden');
    }
  }, [isMenuOpen]);

  const menuItems = [
    { name: 'Início', href: '#home' },
    { name: 'ERP', href: '#erp' },
    { name: 'Processo', href: '#process' },
    { name: 'Contato', href: '#contact' },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`${isMenuOpen ? 'fixed top-0' : 'absolute md:fixed top-0'} w-full z-50 transition-all duration-300 bg-transparent ${
        scrolled && !isMenuOpen ? 'md:bg-slate-900/90 md:backdrop-blur-md md:shadow-lg' : ''
      } ${isMenuOpen ? 'transform-none' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <motion.div whileHover={{ scale: 1.05 }}>
            <Image
              src="/logo_axion.png"
              alt="Axion Soluções"
              width={180}
              height={47}
              priority
            />
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {menuItems.map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                whileHover={{ scale: 1.05 }}
                className="text-gray-200 hover:text-primary-400 transition-colors duration-200 font-medium"
              >
                {item.name}
              </motion.a>
            ))}
          </nav>

          {/* CTA Link */}
          <div className="hidden md:block">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              className="text-primary-300 hover:text-primary-400 font-medium transition-colors"
            >
              Fale Conosco
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Drawer Mobile em tela cheia */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 md:hidden flex flex-col justify-center items-center gap-8 px-8 bg-[radial-gradient(ellipse_at_top_left,rgba(24,144,255,0.45)_0%,rgba(11,17,32,1)_65%),radial-gradient(ellipse_at_bottom_right,rgba(139,92,246,0.55)_0%,rgba(11,17,32,1)_85%),radial-gradient(ellipse_at_bottom,rgba(139,92,246,0.45)_0%,transparent_80%)]"
            onClick={() => setIsMenuOpen(false)}
          >
            {/* Botão fechar */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsMenuOpen(false);
              }}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 transition-colors"
            >
              <X size={28} className="text-gray-200" />
            </button>
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-2xl font-semibold text-gray-100 hover:text-primary-300 transition-colors"
              >
                {item.name}
              </a>
            ))}
            <a
              href="#contact"
              className="mt-4 text-primary-300 text-xl font-semibold"
            >
              Fale Conosco
            </a>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}; 