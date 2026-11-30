'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { getWhatsAppUrl } from '@/lib/brand';
import { Sparkles, ArrowRight, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Servicios', href: '#servicios' },
    { label: 'Problema vs Solución', href: '#comparativa' },
    { label: 'Metodología 14 Días', href: '#metodologia' },
    { label: 'Casos de Éxito', href: '#casos' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 pt-4 transition-all duration-300">
      <nav
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'glass-panel shadow-glow-violet/10 py-3 px-6'
            : 'bg-dark-card/40 backdrop-blur-md border border-white/5 py-4 px-6'
        } flex items-center justify-between`}
      >
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-violet to-brand-cyan flex items-center justify-center p-0.5 shadow-glow-violet group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-dark-bg rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-brand-cyan animate-pulse" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-sans font-extrabold text-lg tracking-tight text-white flex items-center gap-1.5">
              IAgente <span className="text-gradient">Digital</span>
            </span>
            <span className="text-[10px] uppercase tracking-wider text-text-muted font-medium">
              Branding & Crecimiento
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-text-secondary hover:text-white transition-colors relative py-1 hover:after:w-full after:w-0 after:h-0.5 after:bg-brand-violet after:absolute after:bottom-0 after:left-0 after:transition-all"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={getWhatsAppUrl('Hola IAgente Digital, deseo agendar un diagnóstico estratégico para mi empresa.')}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-brand-violet to-brand-cyan hover:opacity-95 shadow-glow-violet transition-all active:scale-95"
          >
            <span>Agendar Diagnóstico</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-text-secondary hover:text-white p-2"
          aria-label="Abrir Menú"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 p-5 rounded-2xl glass-panel flex flex-col gap-4 animate-in fade-in slide-in-from-top-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-text-secondary hover:text-white font-medium py-2 border-b border-dark-border"
            >
              {link.label}
            </a>
          ))}
          <a
            href={getWhatsAppUrl('Hola IAgente Digital, deseo agendar un diagnóstico estratégico para mi empresa.')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full text-center py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-brand-violet to-brand-cyan shadow-glow-violet mt-2 flex items-center justify-center gap-2"
          >
            <span>Agendar Diagnóstico</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
}
