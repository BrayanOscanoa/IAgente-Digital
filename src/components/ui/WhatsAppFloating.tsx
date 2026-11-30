'use client';

import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '@/lib/brand';

export default function WhatsAppFloating() {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-end gap-3">
      {/* Tooltip interactivo de alta conversión */}
      {showTooltip && (
        <div className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-2xl glass-card border border-brand-cyan/30 text-xs text-white shadow-glow-cyan/20 animate-bounce">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>¡Estamos en línea! Escríbenos directamente</span>
          <button
            onClick={() => setShowTooltip(false)}
            className="text-text-muted hover:text-white p-0.5 ml-1"
            aria-label="Cerrar mensaje"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Botón flotante */}
      <a
        href={getWhatsAppUrl('Hola IAgente Digital, me gustaría consultar por sus servicios de branding y desarrollo web.')}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-gradient-to-tr from-brand-violet to-brand-cyan flex items-center justify-center text-white shadow-glow-violet hover:scale-110 active:scale-95 transition-all group relative"
        aria-label="Contactar por WhatsApp a IAgente Digital"
      >
        <MessageCircle className="w-7 h-7" />
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-dark-bg" />
      </a>
    </div>
  );
}
