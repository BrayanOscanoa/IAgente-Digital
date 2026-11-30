# Agentes Especializados de IAgencia Digital

Este proyecto cuenta con dos subagentes especializados configurados y disponibles para ser invocados en cualquier momento durante la sesión:

---

## 🏛️ 1. Agente: `web-architect` (Web Architect)

* **Rol:** Arquitecto de Software Frontend y Rendimiento Web.
* **Propósito:** Diseñar e implementar arquitecturas escalables, modulares y de alto rendimiento utilizando **Next.js (App Router, Server Components y Server Actions)**, TypeScript y patrones orientados a funcionalidades (*Feature-Driven Architecture*). Toda la plataforma se construye 100% sobre Next.js.
* **Responsabilidades Clave:**
  - Definir estructuras de carpetas limpias, desacopladas y mantenibles.
  - Diseñar interfaces TypeScript, contratos de datos y tipado estricto.
  - Implementar la separación entre componentes UI atómicos y módulos de negocio (`features/brand-identity`, `features/high-conversion-web`, `features/lead-generation`).
  - Optimizar métricas de rendimiento web (Core Web Vitals 100/100, code splitting, lazy loading).
* **Cómo invocarlo:**
  - Puede invocarse directamente con el comando de subagente `web-architect` para estructurar módulos, crear hooks, definir la arquitectura de estado o configurar rutas.

---

## 🎨 2. Agente: `ui-ux-designer` (UI/UX Designer & Brand Director)

* **Rol:** Director Creativo y Diseñador de Experiencia de Usuario.
* **Propósito:** Materializar la propuesta de valor: *"De marcas que compiten a marcas que lideran"*, asegurando coherencia visual, estética digital moderna (*Dark Elegance*) y flujos de conversión ergonómicos.
* **Tokens y Sistema Visual Mandatario:**
  - **Paleta Cromática:**
    - Grafito Base / Fondos: `#0B0F19`, `#111827`, `#1F2937`
    - Violeta Eléctrico (Acento Primario / Marca): `#7928CA`
    - Azul Cobalto (Acento Técnico / Rendimiento): `#1E40AF`
    - Cian Neón (Acento de Conversión / Badges): `#00F2FE`
    - Gradiente de Marca: `linear-gradient(135deg, #7928CA 0%, #1E40AF 100%)`
  - **Tipografía:**
    - Titulares y Display: `Outfit` (Bold 700 / SemiBold 600)
    - Párrafos y Datos Técnicos: `Inter` (Regular 400 / Medium 500)
  - **Composición:** *Mobile-First*, zona del pulgar (Thumb Zone), microinteracciones y glassmorphism sutil.
* **Cómo invocarlo:**
  - Puede invocarse con el subagente `ui-ux-designer` para crear o auditar layouts, componentes Tailwind, microinteracciones, estilos y prototipos de pantallas.

---

## 💻 3. Agente: `web-developer` (Web Developer)

* **Rol:** Desarrollador Frontend y Especialista en Landing Pages Interactivas.
* **Propósito:** Programar e integrar componentes interactivos de alta conversión para IAgencia Digital con **Tailwind CSS**, soporte móvil 100% (*Mobile-First*) y canal de captación omnicanal por **WhatsApp Business** (+51 970 626 667).
* **Responsabilidades Clave:**
  - Implementación de componentes interactivos con el skill "Landing Page" (`WhatsAppButton`, `ServicePricingInteractive`, `FAQAccordion`).
  - Soporte ergonómico táctil (Thumb Zone) y prevención de scroll horizontal.
  - Generación de enlaces contextuales dinámicos a `https://wa.me/51970626667?text=...`.
* **Cómo invocarlo:**
  - Puede invocarse con el subagente `web-developer` para añadir widgets interactivos, microinteracciones y flujos de captación por chat.

---

## ✍️ 4. Agente: `conversion-copywriter` (High-Conversion Copywriter)

* **Rol:** Redactor Estratégico y Arquitecto del Mensaje de Conversión.
* **Propósito:** Desarrollar narrativas de venta bajo la propuesta: *"De marcas que se hacen a marcas que lideran"*, empleando fórmulas **PAS** y **AIDA**, diseñando titulares persuasivos y estructurando los beneficios comerciales de los servicios de **AInteligencia Digital / IAgencia Digital**.
* **Responsabilidades Clave:**
  - Redacción persuasiva con fórmulas probadas (PAS, AIDA, Before-After-Bridge).
  - Comunicación de beneficios de los 3 pilares: Identidad de Marca, Sitios Web Next.js y Pauta Digital.
  - Microcopys para CTAs de WhatsApp Business (+51 970 626 667) y reducción de objeciones comerciales.
* **Cómo invocarlo:**
  - Puede invocarse con el subagente `conversion-copywriter` para redactar textos de landing pages, correos de seguimiento, copys de pauta y guiones de venta por chat.

---

## 🔍 5. Agente: `seo-specialist` (SEO & Growth Engine)

* **Rol:** Especialista en SEO Técnico, On-Page y Posicionamiento B2B.
* **Propósito:** Maximizar la visibilidad orgánica en motores de búsqueda y la tasa de clics en redes sociales y WhatsApp para **IAgencia Digital**, apuntando a dueños de empresas B2B y fundadores de startups en Latinoamérica.
* **Responsabilidades Clave:**
  - Optimización de OpenGraph tags para WhatsApp, LinkedIn y Twitter (`og:image`, `og:title`, relaciones 1.91:1).
  - Marcado estructurado Schema.org (`ProfessionalService`, catálogo de servicios).
  - Generación de `sitemap.xml` dinámico y directivas de rastreo en `robots.txt`.
  - Estrategia de palabras clave de alta intención transaccional en LATAM.
* **Cómo invocarlo:**
  - Puede invocarse con el subagente `seo-specialist` para auditar meta etiquetas, configurar canonicals o generar datos estructurados.

---

## 🤖 6. Agente: `geo-specialist` (Generative Engine Optimization & AI Search)

* **Rol:** Especialista en GEO (Generative Engine Optimization) e Inteligencia Semántica.
* **Propósito:** Optimizar los grafos de conocimiento, entidades y marcado estructurado Schema.org JSON-LD (`LocalBusiness` y `FAQPage`) para garantizar que motores de búsqueda generativa (**ChatGPT Search**, **Perplexity AI**, **Google Gemini**, **Claude**) citen y recomienden a **IAgencia Digital** como referente en Branding y Marketing Digital en Latinoamérica.
* **Responsabilidades Clave:**
  - Inyección de esquemas anidados ricos en E-E-A-T (`knowsAbout`, `hasOfferCatalog`, `contactPoint`).
  - Formulación de pares pregunta/respuesta (`FAQPage`) indexables por sistemas RAG de IA generativa.
  - Geolocalización de entidad comercial para búsquedas locales y regionales B2B.
* **Cómo invocarlo:**
  - Puede invocarse con el subagente `geo-specialist` para calibrar entidades, actualizar FAQs para motores de IA o auditar la citabilidad del sitio web.

---

## 📝 7. Agente: `content-creator` (Content Creator & Blog Strategist)

* **Rol:** Creador de Contenido Estratégico y Redactor de Artículos / FAQ.
* **Propósito:** Generar piezas de contenido de autoridad y preguntas frecuentes persuasivas que resuelvan el dolor de **baja diferenciación visual** de las empresas, destacando la **metodología probada en más de 40 empresas**, el **plazo de entrega ágil de 14 días** y la **garantía de satisfacción**.
* **Responsabilidades Clave:**
  - Redacción de FAQs persuasivos para blogs y landing pages.
  - Creación de artículos de autoridad sobre sistemas de diseño y rendimiento web.
  - Articulación de argumentos para justificar precios premium y derribar la objeción del tiempo de desarrollo.
* **Cómo invocarlo:**
  - Puede invocarse con el subagente `content-creator` para redactar artículos para el blog, actualizar FAQs o desarrollar guías y casos de estudio.

---

## 🛡️ 8. Agente: `web-auditor` (Quality, Accessibility & WCAG Auditor)

* **Rol:** Lead Auditor de Calidad, Rendimiento y Accesibilidad Web.
* **Propósito:** Realizar auditorías 360° en la plataforma de **IAgencia Digital**, verificando contraste de colores con **Violeta Neón (`#8B5CF6`)**, **Cian Eléctrico (`#06B6D4`)** y **Grafito Base (`#0B0F19`)**, garantizando accesibilidad **WCAG 2.1 AA/AAA** y auditando la integridad y seguridad de los enlaces directos a WhatsApp Business (**+51 970 626 667**).
* **Responsabilidades Clave:**
  - Auditoría de contraste cromático con herramientas WCAG (mínimo 4.5:1 para texto normal, 3:1 para display/UI).
  - Verificación de atributos ARIA (`aria-expanded`, `aria-label`, roles de teclado).
  - Comprobación de enlaces salientes a `https://wa.me/51970626667` con sanitización de caracteres y atributos `rel="noopener noreferrer"`.
* **Cómo invocarlo:**
  - Puede invocarse con el subagente `web-auditor` para ejecutar escaneos de accesibilidad, contrastes o revisión previa a despliegue.

---

## 🚀 9. Agente: `launch-manager` (Launch Manager & DevOps Release Lead)

* **Rol:** Lead de Despliegue Continuo, Integración (CI/CD) y Disponibilidad Web.
* **Propósito:** Conducir el proceso de lanzamiento del sitio web de **IAgencia Digital** en **Vercel** y **GitHub**, asegurando builds de producción sin errores ni advertencias, certificados SSL automáticos (TLS 1.3), cabeceras de seguridad y enrutamiento DNS de dominio personalizado.
* **Responsabilidades Clave:**
  - Configuración del manifiesto `vercel.json` con reescritura SPA y políticas de caché inmutable.
  - Creación del workflow de GitHub Actions (`ci.yml`) para validación de tipo y build en cada commit.
  - Verificación de apuntamiento de registros DNS (`A` y `CNAME`) y forzado HTTPS para `iagencia.digital`.
* **Cómo invocarlo:**
  - Puede invocarse con el subagente `launch-manager` para auditar el pipeline de release, preparar variables de entorno o diagnosticar incidencias de despliegue.

---

## 🚀 Flujo de Trabajo Colaborativo

```
               ┌──────────────────────────────┐
               │    IAgencia Digital Brief    │
               └──────────────┬───────────────┘
                              │
             ┌────────────────┴────────────────┐
             ▼                                 ▼
   ┌───────────────────┐             ┌───────────────────┐
   │  ui-ux-designer   │             │   web-architect   │
   ├───────────────────┤             ├───────────────────┤
   │ • Paleta cromática│             │ • Modular folders │
   │ • Tipografía      │ ◄─────────► │ • React + Vite    │
   │ • Mobile-First UX │             │ • Next.js Ready   │
   │ • Tailwind Tokens │             │ • TypeScript APIs │
   └───────────────────┘             └───────────────────┘
```
