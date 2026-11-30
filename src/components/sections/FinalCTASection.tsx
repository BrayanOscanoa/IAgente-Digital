'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Sparkles, CheckCircle2, ShieldCheck, Loader2 } from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/brand';
import { saveLeadToFirestore } from '@/lib/firebase';

export default function FinalCTASection() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    service: 'Sitio Web de Alta Conversión con Next.js',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Intenta registrar el lead en Firebase Firestore (si las credenciales están configuradas)
      if (process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
        await saveLeadToFirestore({
          name: formData.name,
          company: formData.company,
          service: formData.service,
        });
      }
    } catch (err) {
      console.warn('Aviso Firebase: No se guardó en Firestore (revisar credenciales), derivando a WhatsApp:', err);
    } finally {
      setLoading(false);
      // Siempre redirige al WhatsApp oficial sin bloquear la conversión del usuario
      const message = `¡Hola IAgente Digital! Mi nombre es ${formData.name} de la empresa ${formData.company}. Estoy interesado en: ${formData.service}. Quiero coordinar mi diagnóstico estratégico.`;
      window.open(getWhatsAppUrl(message), '_blank');
    }
  };

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative bg-dark-bg overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-brand-violet/20 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl p-8 sm:p-14 bg-gradient-to-b from-dark-card to-dark-bg border border-brand-violet/40 shadow-glow-combo"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column: Copy & Urgency */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-violet/20 border border-brand-violet/30 text-brand-cyan text-xs font-semibold uppercase tracking-wider mb-6">
                <Sparkles className="w-3.5 h-3.5" /> Da el salto definitivo
              </div>

              <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-6 leading-tight">
                Deja de ser una marca común. <br />
                <span className="text-gradient">Conviértete en el referente.</span>
              </h2>

              <p className="text-base text-text-secondary leading-relaxed mb-8">
                Agendemos un diagnóstico estratégico gratuito de 20 minutos por WhatsApp. Analizaremos tu posicionamiento actual y te mostraremos la hoja de ruta exacta de 14 días.
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-white">
                  <CheckCircle2 className="w-5 h-5 text-brand-cyan shrink-0" />
                  <span>Sin compromisos ni ventas forzadas. Auditoría 100% útil.</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-white">
                  <ShieldCheck className="w-5 h-5 text-brand-violet shrink-0" />
                  <span>Cupos limitados a 4 empresas por mes para garantizar la entrega en 14 días.</span>
                </div>
              </div>
            </div>

            {/* Right Column: Lead Capture Form */}
            <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10">
              <h3 className="text-xl font-bold text-white mb-2">
                Solicitar Diagnóstico Estratégico
              </h3>
              <p className="text-xs text-text-secondary mb-6">
                Completa tus datos: se registrarán en tu base de datos y se abrirá el chat oficial en WhatsApp.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-text-secondary uppercase mb-1.5">
                    Tu Nombre Completo
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Martín Gómez"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-dark-bg border border-dark-border focus:border-brand-violet focus:ring-1 focus:ring-brand-violet text-white text-sm outline-none transition-all placeholder:text-text-muted"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-text-secondary uppercase mb-1.5">
                    Nombre de tu Empresa / Startup
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Inova Tech B2B"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-dark-bg border border-dark-border focus:border-brand-violet focus:ring-1 focus:ring-brand-violet text-white text-sm outline-none transition-all placeholder:text-text-muted"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-text-secondary uppercase mb-1.5">
                    Servicio de Mayor Interés
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-dark-bg border border-dark-border focus:border-brand-violet focus:ring-1 focus:ring-brand-violet text-white text-sm outline-none transition-all"
                  >
                    <option value="Diseño de Identidad de Marca y Sistemas Visuales">
                      Diseño de Identidad de Marca y Sistemas Visuales
                    </option>
                    <option value="Sitio Web de Alta Conversión con Next.js">
                      Sitio Web de Alta Conversión con Next.js
                    </option>
                    <option value="Estrategia de Redes y Pauta Digital">
                      Estrategia de Redes y Pauta Digital
                    </option>
                    <option value="Paquete Completo de Transformación en 14 Días">
                      Paquete Completo de Transformación en 14 Días
                    </option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-brand-violet to-brand-cyan hover:opacity-95 shadow-glow-violet transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Registrando lead...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Enviar y Abrir Chat en WhatsApp</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
