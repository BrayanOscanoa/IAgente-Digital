'use client';

import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { getWhatsAppUrl, WHATSAPP_CONFIG } from '@/lib/whatsapp';

interface WhatsAppButtonProps {
  customMessage?: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ customMessage }) => {
  const [showTooltip, setShowTooltip] = useState(true);
  const targetUrl = getWhatsAppUrl(customMessage);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end group">
      {/* Tooltip flotante interactivo */}
      {showTooltip && (
        <div className="mb-3 hidden sm:flex items-center gap-2 bg-surface-dark/95 border border-emerald-500/30 text-white text-xs px-3.5 py-2 rounded-xl shadow-2xl backdrop-blur-md animate-bounce">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>¿Hablamos por WhatsApp? (+51 970 626 667)</span>
          <button
            onClick={() => setShowTooltip(false)}
            className="text-slate-400 hover:text-white ml-1 p-0.5"
            aria-label="Cerrar tooltip"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Botón flotante principal de WhatsApp */}
      <a
        href={targetUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar a IAgencia Digital por WhatsApp"
        className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30 hover:scale-105 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-emerald-400/40"
      >
        <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8 fill-current text-white" />
      </a>
    </div>
  );
};
