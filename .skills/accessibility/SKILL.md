---
name: accessibility
description: Protocolo de accesibilidad web bajo los lineamientos WCAG 2.1 AA/AAA. Cobertura de navegación por teclado, roles y atributos semánticos ARIA, feedback de foco visual y ergonomía táctil en dispositivos móviles.
---

# ♿ Skill: Accessibility (WCAG 2.1 AA / AAA)

Esta skill establece las normas de accesibilidad universal para todos los componentes frontend de **IAgencia Digital**.

## 1. Reglas ARIA & Semántica HTML
- Utilizar elementos semánticos nativos (`<button>`, `<header>`, `<main>`, `<nav>`, `<footer>`) en lugar de `<div>` con manejadores de click.
- En componentes interactivos desplegables (como `FAQAccordion`):
  - Atributo `aria-expanded="true|false"` en el botón disparador.
  - Atributo `aria-controls="{contentId}"` apuntando al panel de respuesta.
  - Atributo `role="region"` y `aria-labelledby="{triggerId}"` en el contenedor de contenido.
- Etiquetas `aria-label` descriptivas en botones con solo íconos (ej. botón flotante de WhatsApp o botones de cierre).

## 2. Navegación por Teclado y Foco Visible
- Todo control interactivo debe poder activarse mediante `Tab` y `Enter` / `Space`.
- Indicadores de foco claros con anillo de contraste:
  `focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2`

## 3. Touch Targets Ergonómicos (Mobile)
- Mínimo 48x48px para cualquier elemento táctil en pantallas móviles para evitar toques accidentales.

