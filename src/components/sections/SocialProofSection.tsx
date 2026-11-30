'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Building2, TrendingUp, Quote, CheckCircle } from 'lucide-react';

export default function SocialProofSection() {
  const stats = [
    { value: '+40', label: 'Empresas impulsadas en LATAM', sub: 'B2B & Startups' },
    { value: '14 Días', label: 'Tiempo promedio de entrega', sub: 'Récord de despliegue' },
    { value: '98%', label: 'Satisfacción de fundadores', sub: 'Garantía cumplida' },
    { value: '3.4x', label: 'Multiplicador de leads B2B', sub: 'Vía Next.js & WhatsApp' },
  ];

  const testimonials = [
    {
      name: 'Carlos Mendoza',
      role: 'CEO & Founder',
      company: 'Logix SaaS B2B',
      quote:
        'Teníamos una web en WordPress que tardaba 6 segundos en cargar y nadie nos contactaba. IAgente Digital transformó nuestro branding y nos construyó una web en Next.js en exactamente 14 días. En el primer mes duplicamos las reuniones de venta.',
      metrics: '+210% reuniones agendadas',
    },
    {
      name: 'Valeria Rivas',
      role: 'Directora de Operaciones',
      company: 'FinTech Andes',
      quote:
        'El nivel de diseño y sofisticación visual que lograron nos permitió justificar una ronda de inversión semilla y cerrar contratos corporativos que antes nos veían como muy pequeños. Dejamos de ser una marca común para liderar.',
      metrics: 'Ronda Semilla de $350K cerrada',
    },
    {
      name: 'Andrés Salcedo',
      role: 'Socio Fundador',
      company: 'Consultoría Estratégica Nexus',
      quote:
        'Lo que más valoro es que entienden el negocio B2B. No es solo diseño bonito: cada sección, cada botón y la integración con WhatsApp está pensado milimétricamente para captar clientes serios.',
      metrics: 'CPA reducido en 45%',
    },
  ];

  return (
    <section id="casos" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-dark-bg">
      <div className="max-w-7xl mx-auto">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-card rounded-2xl p-6 text-center border border-white/5 hover:border-brand-cyan/30 transition-all"
            >
              <div className="text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-brand-violet to-brand-cyan mb-2">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-white mb-1">{stat.label}</div>
              <div className="text-xs text-text-muted">{stat.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan text-xs font-semibold uppercase tracking-wider mb-4">
            Prueba Social Comprobada
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Fundadores que pasaron a liderar su industria
          </h2>
          <p className="text-base sm:text-lg text-text-secondary">
            Resultados tangibles en facturación, reputación y conversión de empresas reales en toda Latinoamérica.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card rounded-3xl p-8 border border-white/5 hover:border-brand-violet/40 transition-all flex flex-col justify-between relative group hover:shadow-glow-violet/20"
            >
              <div>
                <div className="flex items-center gap-1 text-brand-cyan mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-cyan" />
                  ))}
                </div>

                <Quote className="w-8 h-8 text-brand-violet/30 mb-3" />

                <p className="text-sm text-text-secondary leading-relaxed mb-6 italic">
                  "{t.quote}"
                </p>
              </div>

              <div>
                <div className="p-3 rounded-xl bg-brand-violet/10 border border-brand-violet/20 mb-4 text-xs font-semibold text-brand-cyan flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-brand-cyan" />
                  <span>{t.metrics}</span>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-dark-border">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-violet to-brand-cyan flex items-center justify-center text-white font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{t.name}</h4>
                    <p className="text-xs text-text-muted">{t.role} · {t.company}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
