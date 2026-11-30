export const BRAND = {
  name: 'IAgente Digital',
  tagline: 'De ser una marca a ser líder',
  whatsappNumber: '+51 970 626 667',
  whatsappRaw: '51970626667',
  description: 'Transformamos empresas con baja diferenciación visual en referentes indiscutibles de su industria. Diseño estratégico, desarrollo web en Next.js y pauta digital en 14 días.',
};

export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMsg = '¡Hola IAgente Digital! Quiero agendar un diagnóstico estratégico para transformar mi marca y liderar mi industria.';
  const msg = customMessage || defaultMsg;
  return `https://wa.me/${BRAND.whatsappRaw}?text=${encodeURIComponent(msg)}`;
}
