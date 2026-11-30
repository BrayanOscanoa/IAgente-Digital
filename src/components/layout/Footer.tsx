'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { BRAND, getWhatsAppUrl } from '@/lib/brand';
import { Sparkles, ArrowUpRight, MessageCircle } from 'lucide-react';

export default function Footer() {
  const [year, setYear] = useState<number>(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-dark-card border-t border-dark-border pt-16 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Logo & Bio */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-violet to-brand-cyan flex items-center justify-center p-0.5 shadow-glow-violet">
                <div className="w-full h-full bg-dark-bg rounded-[10px] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-brand-cyan" />
                </div>
              </div>
              <span className="font-extrabold text-lg text-white">
                IAgente <span className="text-gradient">Digital</span>
              </span>
            </Link>
            <p className="text-sm text-text-secondary max-w-md leading-relaxed mb-6">
              Agencia de Branding, Inteligencia Artificial y Marketing Digital. Transformamos empresas con baja diferenciación en líderes de su industria con nuestra metodología de 14 días.
            </p>
            <div className="flex items-center gap-2 text-xs text-text-muted">
              <span>WhatsApp Directo:</span>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-cyan hover:underline font-semibold"
              >
                {BRAND.whatsappNumber}
              </a>
            </div>
          </div>

          {/* Enlaces de Navegación */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Navegación
            </h4>
            <ul className="space-y-2.5 text-sm text-text-secondary">
              <li><a href="#servicios" className="hover:text-white transition-colors">Servicios Principales</a></li>
              <li><a href="#comparativa" className="hover:text-white transition-colors">Problema vs Solución</a></li>
              <li><a href="#metodologia" className="hover:text-white transition-colors">Metodología 14 Días</a></li>
              <li><a href="#casos" className="hover:text-white transition-colors">Casos de Éxito B2B</a></li>
            </ul>
          </div>

          {/* Servicios */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Especialidades
            </h4>
            <ul className="space-y-2.5 text-sm text-text-secondary">
              <li><span>Identidad de Marca</span></li>
              <li><span>Sistemas Visuales B2B</span></li>
              <li><span>Sitios Web en Next.js</span></li>
              <li><span>Core Web Vitals 100/100</span></li>
              <li><span>Pauta Digital & Meta Ads</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-dark-border/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <div>
            © {year} {BRAND.name}. Todos los derechos reservados.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacidad" className="text-text-secondary hover:text-white transition-colors underline">
              Política de Privacidad
            </Link>
            <span>Latinoamérica (Perú, Colombia, México, Chile)</span>
            <a
              href={getWhatsAppUrl('Hola IAgente Digital, requiero soporte o información.')}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-cyan hover:underline"
            >
              Contacto Directo
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
