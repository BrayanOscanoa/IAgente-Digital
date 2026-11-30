'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Search, PenTool, Code2, Rocket, ArrowRight } from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/brand';

export default function MethodologySection() {
  const steps = [
    {
      days: 'Días 1 - 3',
      title: 'Auditoría y Estrategia de Posicionamiento',
      desc: 'Analizamos a fondo tu mercado, competidores directos y dolores de tus clientes ideales. Definimos el ángulo único para convertirte en el líder.',
      icon: Search,
      color: 'from-brand-violet to-brand-violet-deep',
    },
    {
      days: 'Días 4 - 8',
      title: 'Diseño de Identidad Visual y Prototipado UI/UX',
      desc: 'Creamos el sistema visual completo (logo, colores, tipografía) y diseñamos la arquitectura del sitio web orientada a la experiencia del usuario y alta conversión.',
      icon: PenTool,
      color: 'from-brand-violet to-brand-cyan',
    },
    {
      days: 'Días 9 - 12',
      title: 'Desarrollo Web en Next.js y Embudos',
      desc: 'Programamos tu plataforma utilizando Next.js App Router, optimizando tiempos de carga a nivel de milisegundos y conectando los puntos de contacto con WhatsApp.',
      icon: Code2,
      color: 'from-brand-cyan to-brand-cyan-glow',
    },
    {
      days: 'Días 13 - 14',
      title: 'Optimización, Lanzamiento y Activación',
      desc: 'Auditoría 360° de rendimiento, pruebas de conversión en móvil, despliegue global en Edge Network y lanzamiento de campañas publicitarias.',
      icon: Rocket,
      color: 'from-brand-cyan to-brand-violet',
    },
  ];

  return (
    <section id="metodologia" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-dark-card/50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-violet/10 border border-brand-violet/20 text-brand-violet text-xs font-semibold uppercase tracking-wider mb-4">
            Velocidad & Precisión
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Metodología Ágil en 14 Días
          </h2>
          <p className="text-base sm:text-lg text-text-secondary">
            Sin demoras de meses ni reuniones interminables. Un proceso probado paso a paso para pasar de ser una marca a ser líder en dos semanas.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card rounded-2xl p-6 relative border border-white/5 hover:border-brand-violet/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-extrabold uppercase px-3 py-1 rounded-full bg-brand-violet/20 text-brand-cyan border border-brand-violet/30">
                      {step.days}
                    </span>
                    <span className="text-3xl font-black text-dark-muted group-hover:text-brand-violet/40 transition-colors">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-violet/20 to-brand-cyan/20 border border-white/10 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                    <Icon className="w-6 h-6 text-brand-cyan" />
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 text-center">
          <p className="text-sm text-text-secondary mb-4">
            ¿Listo para ver tu negocio completamente renovado en 14 días?
          </p>
          <a
            href={getWhatsAppUrl('Hola IAgente Digital, quiero agendar mi sesión para iniciar la metodología de 14 días.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white bg-dark-border hover:bg-brand-violet hover:text-white transition-all shadow-glow-violet/10"
          >
            <span>Reservar cupo de este mes</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
