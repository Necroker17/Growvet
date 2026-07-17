# 🧠 GrowVet

**Ingeniería Comercial para Clínicas Veterinarias** — la categoría que GrowVet construye y busca poseer en LATAM.

Fundador: Gustavo, MVZ. Base: Cali, Colombia.

Este repositorio es la **única fuente de verdad** del proyecto: estrategia, marca, contenido, oferta, la especificación técnica de VetAI CRM/Copilot y el código del sitio web. Toda decisión confirmada se refleja aquí.

## Empieza por acá
1. **`CLAUDE.md`** — contexto completo del proyecto (léelo primero, siempre)
2. **`decisiones_pendientes.md`** — las 5 decisiones que bloquean avance
3. **`ESTRATEGIA.md`** — teoría GrowVet, escalera de evolución, framework

## Mapa del repo

```
growvet/
├── CLAUDE.md                     ← contexto maestro (leer primero)
├── AGENTS.md                     ← reglas de trabajo para agentes/Claude
├── ESTRATEGIA.md                 ← Teoría GrowVet, escalera, 4 fases
├── marca_growvet.md              ← Diccionario propietario GV-01→GV-16
├── growvet_messaging_bible.md    ← Cadena del enemigo, reglas de tono
├── decisiones_pendientes.md      ← 5 decisiones bloqueantes (D1-D5)
├── aprendizajes.md               ← 15 principios validados
├── ROADMAP.md                    ← 8 etapas de implementación
├── Oferta/                       ← escalera de ofertas, workshop $147, webinar
├── Contenido/                    ← narrativa documental, carruseles, content matrix
├── ManyChat_Flows/               ← automatizaciones y keywords
├── Canales/                      ← configuración de cuentas sociales
├── VetAI/                        ← spec técnica del CRM/Copilot de IA
├── Identidad_Visual/              ← color, tipografía, kit de logo
├── business_plan/                ← modelo de negocio, paquetes, prospectos
├── expediente/                   ← dashboards HTML maestros (documento vivo visual)
└── app/, components/, lib/       ← sitio web Next.js (ver sección abajo) — desplegado en Vercel
```

## Sitio web

One-page corporativa de GrowVet, construida con Next.js 15 (App Router), TypeScript, Tailwind CSS y Framer Motion. Vive en la raíz del repo (`app/`, `components/`, `lib/`) y se despliega en Vercel desde `main`.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producción
npm start        # servir el build
```

Estructura:
- `app/` — layout (fuentes + metadata SEO), página única y favicon (versión mínima del logo).
- `components/LogoMark.tsx` — el isotipo como componente único con tres estados (`chaos` / `orbital` / `modular`) animados con Framer Motion. Regla madre: los puntos se asientan, nunca giran.
- `components/` — las secciones en orden narrativo: Nav, Hero, Sintoma, Cadena, Manifiesto, Metodo, Autoridad, CTA, Footer.
- `lib/links.ts` — enlace de WhatsApp centralizado (botón flotante, footer y CTA de comunidad).

Firma de movimiento:
- **Hero**: caos → sistema orbital (Estado A), una sola vez al cargar. Pulso sutil del punto terracota como señal viva.
- **El Método**: sistema orbital → framework modular (Estado B), disparada al entrar en viewport, una sola vez.
- `prefers-reduced-motion`: la página es 100% estática y completa (Estado A en el hero, Estado B en el método).

Pendiente de conexión: foto real en clínica (ratio 4:5) → reemplazar placeholder en `components/Autoridad.tsx`.

⚠️ El copy del sitio (`components/Metodo.tsx`) ya publica "Clínica Visible" como peldaño de la escalera — coordinar con `decisiones_pendientes.md` D2 antes de dar por cerrado el naming.

## Estado actual (2026-07-17)
GrowVet acaba de pasar por un reposicionamiento estratégico — de "agencia de marketing veterinario" a la categoría propietaria de **Ingeniería Comercial**. El sistema estratégico y operativo está construido, y el sitio web (etapa 06 del roadmap) ya tiene su primera versión en código. Quedan 5 decisiones abiertas antes de poder ejecutar el lanzamiento completo → ver `decisiones_pendientes.md`.

VetAI CRM/Copilot está en fase de especificación (no desarrollo activo aún).
