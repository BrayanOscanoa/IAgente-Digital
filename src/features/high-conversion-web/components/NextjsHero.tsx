import React from 'react';
import { Zap, Code, ShieldCheck, Cpu } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';

export const NextjsHero: React.FC = () => {
  return (
    <section id="high-conversion-web" className="py-20 relative bg-surface-dark/40 border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <Badge variant="cyan" className="mb-4">
            <Zap className="w-3.5 h-3.5 mr-1" />
            Servicio 02: Alta Conversión & Rendimiento
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight max-w-3xl">
            Desarrollo de Sitios Web de Alta Conversión con Next.js
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-2xl">
            Arquitectura Server-First orientada a métricas Core Web Vitals impecables (100/100). No construimos páginas estándar; creamos máquinas de venta ultrarrápidas con Next.js App Router.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card glow>
            <div className="w-12 h-12 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan mb-5">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-display font-semibold text-white mb-2">
              Next.js & Edge Rendering
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Páginas generadas en el borde de la red (Edge Network) que cargan en menos de 0.8s, eliminando la fuga de usuarios impacientes.
            </p>
            <div className="text-xs font-mono text-brand-cyan bg-brand-cyan/5 p-2 rounded border border-brand-cyan/20">
              ⚡ TTFB &lt; 80ms global
            </div>
          </Card>

          <Card glow>
            <div className="w-12 h-12 rounded-xl bg-brand-violet/20 border border-brand-violet/30 flex items-center justify-center text-brand-violet mb-5">
              <Cpu className="w-6 h-6 text-brand-cyan" />
            </div>
            <h3 className="text-xl font-display font-semibold text-white mb-2">
              Arquitectura Screaming & Modular
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Estructura Feature-Driven organizada por dominios de negocio. Escalabilidad garantizada y desacoplamiento limpio entre UI y backend.
            </p>
            <div className="text-xs font-mono text-violet-300 bg-brand-violet/5 p-2 rounded border border-brand-violet/20">
              📦 Zero technical debt
            </div>
          </Card>

          <Card glow>
            <div className="w-12 h-12 rounded-xl bg-brand-cobalt/20 border border-brand-cobalt/30 flex items-center justify-center text-brand-cyan mb-5">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-display font-semibold text-white mb-2">
              Embudos de Conversión Ergonómicos
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Microinteracciones fluidas, formularios reactivos sin recarga y optimización del Thumb Zone para tasas de captura superiores al 4.8%.
            </p>
            <div className="text-xs font-mono text-blue-300 bg-brand-cobalt/10 p-2 rounded border border-brand-cobalt/30">
              📈 +42% promedio en lead gen
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
