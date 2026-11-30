'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Layers, Globe, Gauge, Megaphone, Target, ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/brand';

export default function ServicesBentoSection() {
  return (
    <section id="servicios" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-dark-bg">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan text-xs font-semibold uppercase tracking-wider mb-4">
            Servicios Especializados
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Los 3 Pilares para Convertirte en Referente
          </h2>
          <p className="text-base sm:text-lg text-text-secondary">
            Arquitectura integral de branding y tecnología diseñada específicamente para dueños de empresas B2B y fundadores de startups.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Servicio #1: Branding & Sistemas Visuales */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-1 rounded-3xl p-8 glass-card border border-white/5 hover:border-brand-violet/40 transition-all flex flex-col justify-between group hover:shadow-glow-violet/20"
          >
            <div>
              <div className="w-14 h-14 rounded-2xl bg-brand-violet/20 border border-brand-violet/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Palette className="w-7 h-7 text-brand-violet" />
              </div>
              <span className="text-xs font-bold text-brand-violet tracking-wider uppercase">Servicio #1</span>
              <h3 className="text-2xl font-bold text-white mt-1 mb-3">
                Diseño de Identidad de Marca y Sistemas Visuales
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed mb-6">
                Construimos identidades de marca sólidas que transmiten liderazgo y credibilidad corporativa instantánea ante inversionistas y clientes de alto valor.
              </p>

              <div className="space-y-2.5 mb-8">
                {[
                  'Logotipo principal, isotipo y adaptaciones',
                  'Paleta cromática accesible y contrastes',
                  'Tipografías corporativas y jerarquías',
                  'Brandbook y guía de estilo completa',
                  'Activos para redes, pitch deck y papelería',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-text-secondary">
                    <Check className="w-4 h-4 text-brand-violet shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <a
              href={getWhatsAppUrl('Hola IAgente Digital, me interesa cotizar el Diseño de Identidad de Marca y Sistemas Visuales.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between w-full p-4 rounded-xl bg-dark-border/40 hover:bg-brand-violet hover:text-white text-sm font-semibold text-text-primary transition-all group-hover:border group-hover:border-brand-violet/40"
            >
              <span>Consultar por Branding</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Servicio #2: Sitios Web Next.js (Destacado - 2 Cols o Central) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-1 rounded-3xl p-8 bg-gradient-to-b from-brand-violet/10 via-dark-card to-dark-card border border-brand-violet/40 hover:border-brand-cyan/40 transition-all flex flex-col justify-between group shadow-glow-violet/20"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-brand-cyan/20 border border-brand-cyan/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Globe className="w-7 h-7 text-brand-cyan" />
                </div>
                <span className="px-3 py-1 rounded-full bg-brand-cyan/20 text-brand-cyan text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Core Web Vitals 100/100
                </span>
              </div>

              <span className="text-xs font-bold text-brand-cyan tracking-wider uppercase">Servicio #2</span>
              <h3 className="text-2xl font-bold text-white mt-1 mb-3">
                Desarrollo de Sitios Web con Next.js
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed mb-6">
                Desarrollamos páginas web de ultra alta velocidad construidas con Next.js App Router, diseñadas ergonómicamente para convertir visitantes en reuniones de venta.
              </p>

              <div className="space-y-2.5 mb-8">
                {[
                  'Arquitectura Next.js 15 Server Components',
                  'Velocidad de carga en menos de 1 segundo',
                  'SEO Técnico y marcado estructurado Schema.org',
                  'Mobile-First optimizado para zona del pulgar',
                  'Integración directa con WhatsApp Business y CRM',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-white">
                    <Check className="w-4 h-4 text-brand-cyan shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <a
              href={getWhatsAppUrl('Hola IAgente Digital, quiero información para desarrollar mi sitio web de alta conversión con Next.js.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between w-full p-4 rounded-xl bg-gradient-to-r from-brand-violet to-brand-cyan text-white text-sm font-semibold hover:opacity-95 shadow-glow-violet transition-all"
            >
              <span>Solicitar Sitio Web Next.js</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Servicio #3: Posicionamiento y Pauta Digital */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-1 rounded-3xl p-8 glass-card border border-white/5 hover:border-brand-cyan/40 transition-all flex flex-col justify-between group hover:shadow-glow-cyan/20"
          >
            <div>
              <div className="w-14 h-14 rounded-2xl bg-brand-cyan/20 border border-brand-cyan/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Target className="w-7 h-7 text-brand-cyan" />
              </div>
              <span className="text-xs font-bold text-brand-cyan tracking-wider uppercase">Servicio #3</span>
              <h3 className="text-2xl font-bold text-white mt-1 mb-3">
                Posicionamiento en Redes y Pauta Digital
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed mb-6">
                Estrategias de adquisición pagada y orgánica enfocadas en el público B2B, atrayendo directores y fundadores listos para contratar tus servicios.
              </p>

              <div className="space-y-2.5 mb-8">
                {[
                  'Estrategia de contenido B2B de autoridad',
                  'Campañas en Meta Ads (Andromeda) y LinkedIn',
                  'Segmentación avanzada de tomadores de decisión',
                  'Medición de CAC, ROAS y tasa de conversión',
                  'Alineación del copy comercial a WhatsApp',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-text-secondary">
                    <Check className="w-4 h-4 text-brand-cyan shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <a
              href={getWhatsAppUrl('Hola IAgente Digital, me gustaría consultar por la Estrategia de Posicionamiento y Pauta Digital.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between w-full p-4 rounded-xl bg-dark-border/40 hover:bg-brand-cyan hover:text-dark-bg text-sm font-semibold text-text-primary transition-all group-hover:border group-hover:border-brand-cyan/40"
            >
              <span>Consultar por Pauta Digital</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
