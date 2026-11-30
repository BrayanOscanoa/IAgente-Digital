import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { BRAND } from '@/lib/brand';

export const metadata = {
  title: `Política de Privacidad | ${BRAND.name}`,
  description: 'Política de privacidad y tratamiento de datos personales de IAgente Digital.',
};

export default function PrivacidadPage() {
  return (
    <div className="min-h-screen bg-dark-bg text-text-primary py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al inicio</span>
        </Link>

        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-white/10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-brand-violet/20 border border-brand-violet/30 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-brand-cyan" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
                Política de Privacidad
              </h1>
              <p className="text-xs text-text-muted mt-1">
                Última actualización: Noviembre 2026
              </p>
            </div>
          </div>

          <div className="space-y-6 text-sm text-text-secondary leading-relaxed">
            <section>
              <h2 className="text-lg font-bold text-white mb-2">1. Responsable del Tratamiento</h2>
              <p>
                <strong>{BRAND.name}</strong>, con domicilio en Latinoamérica y canal de atención directa en WhatsApp (+51 970 626 667), es responsable del tratamiento de los datos personales suministrados voluntariamente por los usuarios a través de este sitio web.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white mb-2">2. Datos que Recopilamos</h2>
              <p>
                Recopilamos únicamente la información necesaria para coordinar diagnósticos estratégicos de branding y desarrollo web:
              </p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Nombre y apellido del solicitante.</li>
                <li>Nombre de la empresa o startup representada.</li>
                <li>Servicio de interés profesional.</li>
                <li>Número de teléfono para contacto directo a través de WhatsApp.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white mb-2">3. Finalidad del Tratamiento</h2>
              <p>
                Los datos recolectados se utilizan exclusivamente para:
              </p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Responder a solicitudes de auditoría y diagnóstico de marca.</li>
                <li>Enviar cotizaciones personalizadas solicitadas por el titular.</li>
                <li>Coordinar reuniones comerciales de mutuo acuerdo.</li>
              </ul>
              <p className="mt-2">
                No vendemos, alquilamos ni compartimos sus datos personales con terceros para fines comerciales o de spam.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white mb-2">4. Seguridad y Retención</h2>
              <p>
                Implementamos estándares técnicos de cifrado y bases de datos seguras en la nube (Google Cloud / Firebase Firestore) para proteger su información contra accesos no autorizados.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white mb-2">5. Derechos del Titular y Contacto</h2>
              <p>
                Usted puede solicitar la rectificación, actualización o eliminación definitiva de sus datos en cualquier momento comunicándose directamente a nuestro WhatsApp oficial: <strong>{BRAND.whatsappNumber}</strong>.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
