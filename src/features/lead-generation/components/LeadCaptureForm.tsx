'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Send, CheckCircle2 } from 'lucide-react';
import type { LeadSubmissionPayload } from '../types';

export const LeadCaptureForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<LeadSubmissionPayload>({
    name: '',
    email: '',
    company: '',
    serviceInterest: 'full-ecosystem',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulación de envío con arquitectura reactiva
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="glass-card p-8 rounded-2xl text-center border-brand-cyan/40">
        <CheckCircle2 className="w-12 h-12 text-brand-cyan mx-auto mb-4" />
        <h4 className="text-xl font-display font-bold text-white mb-2">Solicitud Recibida</h4>
        <p className="text-slate-300 text-sm max-w-md mx-auto">
          Un arquitecto de IAgencia Digital analizará tu infraestructura y marca para presentarte una propuesta de transformación de alto rendimiento.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel p-6 sm:p-8 rounded-2xl max-w-xl mx-auto space-y-4">
      <div>
        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
          Nombre Completo
        </label>
        <input
          type="text"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Ej: Carolina Morales"
          className="w-full bg-surface-card border border-slate-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-brand-violet"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
            Correo Corporativo
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="carolina@empresa.com"
            className="w-full bg-surface-card border border-slate-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-brand-violet"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
            Empresa / Proyecto
          </label>
          <input
            type="text"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            placeholder="Nombre de la marca"
            className="w-full bg-surface-card border border-slate-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-brand-violet"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
          Servicio de Interés Primario
        </label>
        <select
          value={formData.serviceInterest}
          onChange={(e) =>
            setFormData({
              ...formData,
              serviceInterest: e.target.value as LeadSubmissionPayload['serviceInterest'],
            })
          }
          className="w-full bg-surface-card border border-slate-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-brand-violet"
        >
          <option value="brand-identity">Diseño de Identidad de Marca y Sistemas Visuales</option>
          <option value="high-conversion-web">Desarrollo de Sitios Web de Alta Conversión (Next.js)</option>
          <option value="full-ecosystem">Ecosistema Completo (Branding + Next.js Web)</option>
        </select>
      </div>

      <Button type="submit" variant="glow" size="lg" className="w-full gap-2 mt-2">
        <Send className="w-4 h-4" /> Solicitar Auditoría Estratégica
      </Button>
    </form>
  );
};
