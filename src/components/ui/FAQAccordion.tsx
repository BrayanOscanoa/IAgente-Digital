'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Card } from '@/components/ui/Card';

interface FAQItem {
  question: string;
  answer: string;
  tag?: string;
}

export const FAQAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: '¿Por qué mi empresa pierde clientes frente a competidores con productos inferiores al mío?',
      tag: 'Diferenciación & Dolor',
      answer:
        'La percepción visual es la primera prueba de calidad que evalúa tu cliente. Si tu marca luce genérica o desactualizada, el prospecto asume que tu servicio también lo es y migra hacia opciones con mejor presencia. En IAgencia Digital resolvemos esta fuga diseñando un Sistema Visual de Alta Autoridad y sitios web en Next.js ultrarrápidos para que lideres tu categoría sin competir por precio.',
    },
    {
      question: '¿En qué consiste exactamente su metodología de entrega en 14 días?',
      tag: 'Metodología 14 Días',
      answer:
        'Nuestra metodología ágil en 3 fases, probada en más de 40 empresas en Latinoamérica, elimina la burocracia: Días 1-4 (Dirección Creativa y Tokens de Marca), Días 5-10 (Desarrollo Server-First en Next.js con 100/100 Core Web Vitals) y Días 11-14 (Embudos, WhatsApp directo +51 970 626 667 y lanzamiento). En 14 días tienes un activo comercial listo para facturar.',
    },
    {
      question: '¿Cómo garantizan la satisfacción y que el diseño no sea una plantilla genérica?',
      tag: 'Garantía Total',
      answer:
        'Cero plantillas prefabricadas. Todo se diseña a medida desde cero en Figma con traslación directa a código Tailwind CSS. Respaldamos nuestro trabajo con Garantía de Satisfacción: iteramos en etapas de validación estructuradas hasta que la identidad y la experiencia web reflejen fielmente el liderazgo de tu negocio.',
    },
    {
      question: '¿Qué incluye la entrega completa del sistema de marca y sitio web?',
      tag: 'Entregables Llave en Mano',
      answer:
        'Recibes manual de identidad 360°, Design System en Figma, tokens CSS, sitio web Server-First en Next.js con carga menor a 0.8s, kits de anuncios para Meta Ads y canal directo a WhatsApp con mensajes contextuales para captación instantánea.',
    },
    {
      question: '¿Cómo asegura esta inversión un retorno comercial medible (ROI)?',
      tag: 'ROI & Conversión',
      answer:
        'Nuestra metodología ha generado un incremento promedio de hasta +42% en captura de leads calificados y reducción de costo por adquisición (CPA). La diferenciación visual justifica tarifas premium y la velocidad de Next.js retiene al 100% del tráfico publicitario.',
    },
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">
          Preguntas Frecuentes
        </h3>
        <p className="text-slate-400 text-xs sm:text-sm mt-1">
          Respuestas técnicas y estratégicas sobre nuestra metodología de trabajo.
        </p>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          const contentId = `faq-content-${index}`;
          const triggerId = `faq-trigger-${index}`;

          return (
            <Card
              key={index}
              className="p-5 border-slate-800 hover:border-slate-700 transition-all"
            >
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={contentId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full flex items-center justify-between gap-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan rounded-lg"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <span className="text-sm font-semibold text-white">{faq.question}</span>
                  {faq.tag && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-brand-violet/20 text-brand-violet-neon border border-brand-violet/30 w-fit">
                      {faq.tag}
                    </span>
                  )}
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-brand-cyan-electric transition-transform duration-200 shrink-0 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div
                  id={contentId}
                  role="region"
                  aria-labelledby={triggerId}
                  className="mt-3 pt-3 border-t border-slate-800/80 text-xs sm:text-sm text-slate-300 leading-relaxed"
                >
                  {faq.answer}
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </section>
  );
};
