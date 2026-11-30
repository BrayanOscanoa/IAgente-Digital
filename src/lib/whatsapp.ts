/**
 * Configuración centralizada de WhatsApp para IAgencia Digital
 */

export const WHATSAPP_CONFIG = {
  phoneNumber: '51970626667',
  displayNumber: '+51 970 626 667',
  defaultMessages: {
    general: 'Hola IAgencia Digital, quiero llevar mi marca de competir a liderar. Deseo agendar una auditoría estratégica.',
    brandIdentity: 'Hola IAgencia Digital, deseo solicitar información sobre el Diseño de Identidad de Marca y Sistemas Visuales.',
    highConversionWeb: 'Hola IAgencia Digital, busco desarrollar un Sitio Web de Alta Conversión con Next.js.',
    urgentAudit: 'Hola IAgencia Digital, necesito una auditoría de rendimiento y conversión para mi sitio web actual.',
  },
};

/**
 * Genera el enlace directo a WhatsApp con codificación segura de caracteres
 */
export function getWhatsAppUrl(message?: string): string {
  const text = message || WHATSAPP_CONFIG.defaultMessages.general;
  return `https://wa.me/${WHATSAPP_CONFIG.phoneNumber}?text=${encodeURIComponent(text)}`;
}
