import React from 'react';
import Navbar from '@/components/layout/Navbar';
import HeroSection from '@/components/sections/HeroSection';
import ProblemSolutionSection from '@/components/sections/ProblemSolutionSection';
import ServicesBentoSection from '@/components/sections/ServicesBentoSection';
import MethodologySection from '@/components/sections/MethodologySection';
import SocialProofSection from '@/components/sections/SocialProofSection';
import FinalCTASection from '@/components/sections/FinalCTASection';
import WhatsAppFloating from '@/components/ui/WhatsAppFloating';
import Footer from '@/components/layout/Footer';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-dark-bg text-text-primary selection:bg-brand-violet/30 selection:text-brand-cyan relative">
      {/* 1. Navbar Flotante Glassmorphism */}
      <Navbar />

      {/* 2. Hero Section de Alto Impacto */}
      <HeroSection />

      {/* 3. Sección Problema vs Solución */}
      <ProblemSolutionSection />

      {/* 4. Bento Grid de Servicios Principales */}
      <ServicesBentoSection />

      {/* 5. Metodología Ágil en 14 Días */}
      <MethodologySection />

      {/* 6. Prueba Social / Casos de Éxito */}
      <SocialProofSection />

      {/* 7. CTA Final & Formulario de Captura */}
      <FinalCTASection />

      {/* 8. Botón Flotante Persistente de WhatsApp + Footer */}
      <WhatsAppFloating />
      <Footer />
    </main>
  );
}
