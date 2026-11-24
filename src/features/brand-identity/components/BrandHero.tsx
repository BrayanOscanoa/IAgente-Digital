import React from 'react';
import { Palette, Layers, Sparkles, CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';

export const BrandHero: React.FC = () => {
  return (
    <section id="brand-identity" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <Badge variant="violet" className="mb-4">
            <Palette className="w-3.5 h-3.5 mr-1" />
            Servicio 01: Identidad & Sistemas Visuales
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight max-w-3xl">
            Diseño de Identidad de Marca y Sistemas Visuales Escalables
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-2xl">
            Construimos identidades magnéticas concebidas para dominar el entorno digital. No sólo logotipos, sino sistemas de diseño integrales con consistencia matemática.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card glow>
            <div className="w-12 h-12 rounded-xl bg-brand-violet/20 border border-brand-violet/30 flex items-center justify-center text-brand-violet mb-5">
              <Sparkles className="w-6 h-6 text-brand-cyan" />
            </div>
            <h3 className="text-xl font-display font-semibold text-white mb-2">
              Sistemas de Diseño Digital
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Tokens cromáticos calibrados, escalas tipográficas armónicas y guías visuales listas para desarrolladores en Figma y código.
            </p>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-cyan" /> Tokens CSS / Tailwind Sync
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-cyan" /> Guías de Componentes UI
              </li>
            </ul>
          </Card>

          <Card glow>
            <div className="w-12 h-12 rounded-xl bg-brand-cobalt/20 border border-brand-cobalt/30 flex items-center justify-center text-brand-cyan mb-5">
              <Layers className="w-6 h-6 text-brand-cyan" />
            </div>
            <h3 className="text-xl font-display font-semibold text-white mb-2">
              Arquitectura de Marca
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Posicionamiento estratégico y narrativa que diferencia tu empresa en mercados saturados. De marcas genéricas a líderes de categoría.
            </p>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-cyan" /> Matriz de Posicionamiento
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-cyan" /> Tono de Voz y Manifiesto
              </li>
            </ul>
          </Card>

          <Card glow>
            <div className="w-12 h-12 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan mb-5">
              <Palette className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-display font-semibold text-white mb-2">
              Kits de Conversión Visual
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Assets adaptados a pauta publicitaria (Meta Ads), carruseles de alta retención e interfaces para maximizar el CTR y retención de marca.
            </p>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-cyan" /> Activos para Campañas Ads
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-cyan" /> Plantillas de Contenido
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
};
