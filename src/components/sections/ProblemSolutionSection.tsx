'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { XCircle, CheckCircle2, AlertTriangle, Zap, ShieldAlert, Award } from 'lucide-react';

export default function ProblemSolutionSection() {
  const commonBrandProblems = [
    'Identidad visual genérica creada sin estrategia ni diferenciación real.',
    'Sitio web lento, desactualizado o en WordPress con alta tasa de rebote.',
    'Pérdida continua de clientes que terminan comprándole a la competencia.',
    'Presupuesto de pauta desperdiciado enviando tráfico a páginas que no convierten.',
    'Sin un mensaje claro ni autoridad ante tomadores de decisiones B2B.',
  ];

  const leaderBrandSolutions = [
    'Identidad de marca premium y memorable que justifica precios más altos.',
    'Sitio web ultra veloz en Next.js (100/100 Core Web Vitals) que retiene visitas.',
    'Flujo continuo de prospectos calificados directo a WhatsApp y CRM.',
    'Embudos de adquisición y pauta digital optimizados para retorno de inversión.',
    'Posicionamiento indiscutible como el líder de categoría en Latinoamérica.',
  ];

  return (
    <section id="comparativa" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-dark-bg">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-violet/10 border border-brand-violet/20 text-brand-violet text-xs font-semibold uppercase tracking-wider mb-4">
            Diferenciación Radical
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            ¿Por qué las marcas comunes pierden clientes?
          </h2>
          <p className="text-base sm:text-lg text-text-secondary">
            En un mercado saturado, la indiferencia es el mayor riesgo. Observa el impacto de pasar de competir a liderar.
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Columna: Marca Común */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl p-8 bg-dark-card border border-red-500/20 relative flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-6 h-6 text-red-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Una Marca Común</h3>
                  <span className="text-xs text-red-400 font-medium">Baja diferenciación y estancamiento</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {commonBrandProblems.map((prob, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-text-secondary leading-relaxed">{prob}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/10 text-xs text-red-300">
              ⚠️ <strong>Resultado:</strong> Clientes comparando solo por precio y márgenes comerciales asfixiados.
            </div>
          </motion.div>

          {/* Columna: Marca Líder con IAgente Digital */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl p-8 bg-gradient-to-b from-brand-violet/10 via-dark-card to-dark-card border border-brand-violet/40 relative shadow-glow-violet/20 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-violet to-brand-cyan flex items-center justify-center shrink-0 shadow-glow-violet">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    Marca Líder <span className="text-xs px-2 py-0.5 rounded-full bg-brand-cyan/20 text-brand-cyan font-semibold">Con IAgente</span>
                  </h3>
                  <span className="text-xs text-brand-cyan font-medium">Autoridad, velocidad y alta conversión</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {leaderBrandSolutions.map((sol, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-cyan shrink-0 mt-0.5" />
                    <span className="text-sm text-white font-medium leading-relaxed">{sol}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-brand-violet/10 border border-brand-violet/30 text-xs text-text-primary flex items-center gap-2">
              <Zap className="w-4 h-4 text-brand-cyan shrink-0" />
              <span><strong>Transformación en 14 Días:</strong> Posicionamiento premium y capacidad de cobrar lo que realmente vale tu servicio.</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
