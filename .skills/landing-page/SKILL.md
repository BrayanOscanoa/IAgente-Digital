---
name: landing-page
description: Especialista en diseño e ingeniería de Landing Pages de alta conversión con Tailwind CSS, Mobile-First (Thumb Zone), integración directa con WhatsApp Business (+51 970 626 667) y optimización ergonómica táctil.
---

# 🚀 Skill: Landing Page (Alta Conversión & Mobile First)

Esta skill guía la construcción, auditoría y optimización de Landing Pages de alta conversión para **IAgencia Digital**.

## 1. Principios Fundamentales
1. **Ergonomía Táctil (Mobile-First Thumb Zone):**
   - El 80%+ del tráfico comercial proviene de dispositivos móviles.
   - Las acciones primarias (CTAs y botón flotante de WhatsApp) deben ubicarse en la zona inferior de fácil acceso para el pulgar.
   - Elementos interactivos con un área táctil mínima de 48x48px (ideal 56px a 64px).

2. **Cero Desborde Horizontal (`overflow-x-hidden`):**
   - Todos los contenedores base deben contar con padding responsivo (`px-4 sm:px-6 lg:px-8`) y anchos máximos controlados (`max-w-7xl`).

3. **Canal Directo de Captación por WhatsApp (+51 970 626 667):**
   - Enlace oficial estandarizado: `https://wa.me/51970626667?text={MENSAJE_ENCODED}`
   - Atributos obligatorios: `target="_blank"` y `rel="noopener noreferrer"`.
   - Mensajes contextuales parametrizados según la sección o servicio clickeado.

4. **Componentes Clave Obligatorios:**
   - **`WhatsAppButton`**: Botón flotante persistente con tooltip animado y feedback táctil.
   - **`ServicePricingInteractive`**: Selector dinámico de servicios/planes con badges de destaque y CTA a WhatsApp.
   - **`FAQAccordion`**: Acordeón interactivo con teclado accesible (ARIA) y respuestas a objeciones frecuentes.

