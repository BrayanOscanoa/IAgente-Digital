'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, TrendingUp, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/brand';

export default function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background radial effects */}
      <div className="absolute inset-0 bg-radial-glow pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-violet/15 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-brand-cyan/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col items-center text-center">
        {/* Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-brand-violet/30 shadow-glow-violet/20 mb-8"
        >
          <Sparkles className="w-4 h-4 text-brand-cyan animate-pulse" />
          <span className="text-xs sm:text-sm font-medium text-text-secondary">
            Agencia de Branding & Crecimiento Digital para B2B y Startups
          </span>
        </motion.div>

        {/* H1 Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-4xl leading-[1.1] mb-6"
        >
          De ser una marca a <span className="text-gradient">ser líder</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-text-secondary max-w-2xl font-normal leading-relaxed mb-10"
        >
          Transformamos empresas con baja diferenciación visual en referentes indiscutibles de su industria.
          Diseño estratégico, desarrollo web en <span className="text-white font-semibold">Next.js</span> y pauta digital en <span className="text-brand-cyan font-semibold">14 días</span>.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-16"
        >
          <a
            href={getWhatsAppUrl('¡Hola! Vengo desde la web y quiero impulsar mi marca ahora para convertirme en líder.')}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-base text-white bg-gradient-to-r from-brand-violet to-brand-cyan hover:opacity-95 shadow-glow-violet active:scale-95 transition-all"
          >
            <span>Impulsar mi marca ahora</span>
            <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#servicios"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-base text-text-secondary hover:text-white glass-card hover:border-brand-violet/40 transition-all"
          >
            Ver servicios
          </a>
        </motion.div>

        {/* Floating Metrics / Proof Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-4xl"
        >
          <div className="glass-card p-6 rounded-2xl flex items-center gap-4 text-left border border-white/5 hover:border-brand-violet/30 transition-all hover:shadow-glow-violet/20">
            <div className="w-12 h-12 rounded-xl bg-brand-violet/20 border border-brand-violet/30 flex items-center justify-center shrink-0">
              <TrendingUp className="w-6 h-6 text-brand-violet" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white">+40</div>
              <div className="text-xs sm:text-sm text-text-secondary">Empresas transformadas en LATAM</div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl flex items-center gap-4 text-left border border-white/5 hover:border-brand-cyan/30 transition-all hover:shadow-glow-cyan/20">
            <div className="w-12 h-12 rounded-xl bg-brand-cyan/20 border border-brand-cyan/30 flex items-center justify-center shrink-0">
              <Clock className="w-6 h-6 text-brand-cyan" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white">14 Días</div>
              <div className="text-xs sm:text-sm text-text-secondary">Tiempo récord de entrega y despliegue</div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl flex items-center gap-4 text-left border border-white/5 hover:border-brand-violet/30 transition-all hover:shadow-glow-violet/20">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-violet/20 to-brand-cyan/20 border border-brand-cyan/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-brand-cyan" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white">+300%</div>
              <div className="text-xs sm:text-sm text-text-secondary">Aumento promedio en conversión B2B</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
