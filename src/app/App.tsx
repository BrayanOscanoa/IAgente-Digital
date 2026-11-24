import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { BrandHero } from '@/features/brand-identity/components/BrandHero';
import { BrandSystemShowcase } from '@/features/brand-identity/components/BrandSystemShowcase';
import { NextjsHero } from '@/features/high-conversion-web/components/NextjsHero';
import { PerformanceBenchmark } from '@/features/high-conversion-web/components/PerformanceBenchmark';
import { LeadCaptureForm } from '@/features/lead-generation/components/LeadCaptureForm';
import { ArrowRight, Flame, Layers } from 'lucide-react';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-slate-100 flex flex-col font-sans">
      <Navbar />

      <main className="flex-grow pt-24">
        {/* Main Hero Header */}
        <section className="relative px-4 sm:px-6 lg:px-8 pt-16 pb-24 overflow-hidden text-center">
          {/* Radial Glow FX */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-violet/15 blur-[120px] rounded-full pointer-events-none" />

          <div className="max-w-4xl mx-auto relative z-10">
            <Badge variant="cyan" className="mb-6">
              <Flame className="w-3.5 h-3.5 mr-1 text-brand-cyan" />
              IAgencia Digital &bull; Arquitectura de Marca & Rendimiento
            </Badge>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-black tracking-tight leading-[1.08] text-white">
              De marcas que compiten a <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-violet via-purple-300 to-brand-cyan">
                marcas que lideran
              </span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
              Fusionamos dirección visual de vanguardia y desarrollo web Server-First en Next.js para convertir visitantes en clientes de alto valor.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                variant="glow"
                size="lg"
                onClick={() => {
                  document.getElementById('captacion')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto gap-2"
              >
                Escalar mi Marca Ahora <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => {
                  document.getElementById('brand-identity')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto gap-2"
              >
                <Layers className="w-4 h-4" /> Explorar Soluciones
              </Button>
            </div>
          </div>
        </section>

        {/* Feature 1: Brand Identity */}
        <BrandHero />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <BrandSystemShowcase />
        </div>

        {/* Feature 2: High Conversion Next.js Web */}
        <NextjsHero />

        {/* Benchmark section */}
        <PerformanceBenchmark />

        {/* Lead Capture Section */}
        <section id="captacion" className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10">
            <Badge variant="violet" className="mb-3">
              Conversión Directa
            </Badge>
            <h3 className="text-3xl sm:text-4xl font-display font-bold text-white">
              ¿Listo para dar el salto al siguiente nivel?
            </h3>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-lg mx-auto">
              Diseñamos la infraestructura de marca y la plataforma tecnológica que tu negocio necesita para liderar su industria.
            </p>
          </div>
          <LeadCaptureForm />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
