'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { ArrowRight, Sparkles, Zap, ShieldCheck } from 'lucide-react';

export const ServicePricingInteractive: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState<'brand' | 'web' | 'all'>('all');

  const plans = [
    {
      id: 'brand',
      title: 'Identidad & Sistemas Visuales',
      subtitle: 'De marcas genéricas a líderes de categoría',
      icon: Sparkles,
      color: 'border-brand-violet/40 text-brand-violet',
      buttonVariant: 'outline' as const,
      features: [
        'Manual de marca e identidad 360°',
        'Design System en Figma & Tokens CSS',
        'Kits de anuncios para Meta Ads',
        'Guía tipográfica y cromática',
      ],
      whatsappMsg: 'Hola IAgencia Digital, deseo solicitar información y cotización para el Diseño de Identidad de Marca y Sistemas Visuales.',
    },
    {
      id: 'all',
      title: 'Full Brand & Next.js Ecosystem',
      subtitle: 'La solución definitiva para dominar tu nicho',
      icon: Zap,
      badge: 'Más Solicitado',
      color: 'border-brand-cyan/50 text-brand-cyan bg-surface-dark/90',
      buttonVariant: 'glow' as const,
      features: [
        'Identidad de Marca completa + Tokens',
        'Sitio Web Next.js Server-First (100/100 CWV)',
        'Embudos de captación ergonómicos',
        'WhatsApp Business directo configurado',
        'Soporte técnico prioritario y analítica',
      ],
      whatsappMsg: 'Hola IAgencia Digital, busco el Ecosistema Completo (Branding + Sitio Web Next.js). Deseo agendar una reunión estratégica.',
    },
    {
      id: 'web',
      title: 'Sitios Web de Alta Conversión',
      subtitle: 'Next.js App Router con 100/100 Core Web Vitals',
      icon: ShieldCheck,
      color: 'border-brand-cobalt/40 text-brand-cyan',
      buttonVariant: 'secondary' as const,
      features: [
        'Arquitectura Next.js App Router',
        'Edge Rendering & Carga en < 0.8s',
        'Formularios reactivos y Thumb Zone',
        'Integración CRM y WhatsApp API',
      ],
      whatsappMsg: 'Hola IAgencia Digital, deseo desarrollar un Sitio Web de Alta Conversión con Next.js.',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <span className="text-xs font-mono uppercase tracking-wider text-brand-cyan block mb-2">
          MODELO DE IMPLEMENTACIÓN
        </span>
        <h3 className="text-3xl sm:text-4xl font-display font-bold text-white">
          Elige el nivel de transformación para tu negocio
        </h3>
        <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-xl mx-auto">
          Atención personalizada e inicio inmediato con nuestro equipo de arquitectura y diseño.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {plans.map((plan) => {
          const Icon = plan.icon;
          const isSelected = selectedPlan === plan.id;

          return (
            <Card
              key={plan.id}
              onClick={() => setSelectedPlan(plan.id as 'brand' | 'web' | 'all')}
              className={`flex flex-col justify-between cursor-pointer border transition-all duration-300 relative ${
                isSelected
                  ? 'border-brand-cyan ring-1 ring-brand-cyan/50 shadow-cyan-glow scale-[1.02]'
                  : 'hover:border-slate-600'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-brand-violet to-brand-cyan text-white text-[11px] font-bold px-3.5 py-1 rounded-full uppercase tracking-wider shadow-md">
                  {plan.badge}
                </div>
              )}

              <div>
                <div className="w-12 h-12 rounded-xl bg-surface-card border border-slate-700 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-brand-cyan" />
                </div>
                <h4 className="text-xl font-display font-bold text-white mb-1.5">{plan.title}</h4>
                <p className="text-xs text-slate-400 mb-6">{plan.subtitle}</p>

                <div className="space-y-3 mb-8">
                  {plan.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <span className="text-brand-cyan font-bold">✓</span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <a
                  href={getWhatsAppUrl(plan.whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full block"
                >
                  <Button variant={plan.buttonVariant} size="md" className="w-full gap-2">
                    Consultar por WhatsApp <ArrowRight className="w-4 h-4" />
                  </Button>
                </a>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
};
