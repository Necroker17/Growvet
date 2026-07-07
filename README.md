# GrowVet — Sitio web

One-page corporativa de GrowVet (**Ingeniería Comercial Veterinaria**). Sitio 100% estático construido con Next.js 15 (App Router), TypeScript, Tailwind CSS y Framer Motion, listo para deploy en Vercel.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producción (estático)
npm start        # servir el build
```

## Estructura

- `app/` — layout (fuentes + metadata SEO), página única y favicon (versión mínima del logo).
- `components/LogoMark.tsx` — el isotipo como componente único con tres estados (`chaos` / `orbital` / `modular`) animados con Framer Motion. Regla madre: los puntos se asientan, nunca giran.
- `components/` — las secciones en orden narrativo: Nav, Hero, Sintoma, Cadena, Manifiesto, Metodo, Autoridad, CTA, Footer.

## Firma de movimiento

- **Hero**: caos → sistema orbital (Estado A), una sola vez al cargar. Pulso sutil del punto terracota como señal viva.
- **El Método**: sistema orbital → framework modular (Estado B), disparada al entrar en viewport, una sola vez.
- `prefers-reduced-motion`: la página es 100% estática y completa (Estado A en el hero, Estado B en el método).

## Pendientes de conexión

- CTA "Unirme a la comunidad de WhatsApp" → enlazar al grupo/canal real (`components/CTA.tsx`).
- Foto real en clínica (ratio 4:5) → reemplazar placeholder en `components/Autoridad.tsx`.
- Enlace de WhatsApp Business → `components/Footer.tsx`.
