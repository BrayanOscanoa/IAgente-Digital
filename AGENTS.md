# Agentes Especializados de IAgencia Digital

Este proyecto cuenta con dos subagentes especializados configurados y disponibles para ser invocados en cualquier momento durante la sesión:

---

## 🏛️ 1. Agente: `web-architect` (Web Architect)

* **Rol:** Arquitecto de Software Frontend y Rendimiento Web.
* **Propósito:** Diseñar e implementar arquitecturas escalables, modulares y de alto rendimiento utilizando **React + Vite**, TypeScript y patrones orientados a funcionalidades (*Feature-Driven Architecture*), así como preparar la infraestructura técnica para los proyectos desarrollados en **Next.js**.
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
