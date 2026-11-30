---
name: launch
description: Protocolo de despliegue continuo (CI/CD) en Vercel y GitHub Actions. Verificación de build limpio sin advertencias ni errores (TypeScript estricto y Vite/Next.js), configuración de certificados SSL automáticos y enrutamiento DNS de dominios personalizados.
---

# 🚀 Skill: Launch (CI/CD, Vercel & GitHub Actions)

Esta skill define la lista de verificación y procesos automatizados para el lanzamiento y disponibilidad 24/7 de los sitios web de **IAgencia Digital**.

## 1. Verificación Pre-Build
- **Type Checking:** Ejecutar `tsc -b` asegurando cero errores de compilación TypeScript.
- **Vite / Next.js Build:** Confirmar que no existan advertencias de dependencias ni bundles desproporcionados (`npm run build`).

## 2. Configuración en Vercel (`vercel.json`)
- **SPA Rewrites:** Redirección limpia de todas las rutas hacia `/index.html`.
- **Cabeceras de Seguridad:**
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
- **Caché Inmutable:** `Cache-Control: public, max-age=31536000, immutable` en `/assets/*`.

## 3. Certificados SSL & Dominio Activo
- Emisión automática de certificados TLS 1.3 con forzado HTTPS (301).
- Registros DNS Anycast para `iagencia.digital` (`A: 76.76.21.21` y `CNAME: cname.vercel-dns.com`).

