# CLAUDE.md — Contexto Maestro de GrowVet

> Lee este archivo completo antes de tocar cualquier otro archivo del repo. Es la fuente de verdad de quién es el proyecto, qué está confirmado y qué sigue abierto.

## Quién es Gustavo
Médico Veterinario Zootecnista (MVZ) licenciado, fundador de **GrowVet**. Base en Cali, Colombia. Opera en LATAM. Su moat irreemplazable: combina criterio clínico real con estrategia digital — ninguna agencia genérica puede replicarlo. Ninguna decisión de producto, marca o contenido puede diluir el hecho de que Gustavo es un veterinario en ejercicio.

## Qué es GrowVet
GrowVet busca crear y poseer la categoría **"Ingeniería Comercial para Clínicas Veterinarias"** en LATAM. Opera en la intersección de tres frentes:

1. **Agencia de marketing digital** para clínicas veterinarias (paquetes: Clínica Visible, Clínica que Crece, Clínica Sistema)
2. **Comunidad educativa** — @medvetpractica (Medicina Veterinaria Aplicada) en Instagram, ~190K seguidores, usada como canal de amplificación
3. **SaaS en desarrollo** — VetAI CRM/Copilot, asistente clínico de IA voice-first

Antecedente: **Veterinarios Conscientes (2023)**, archivado, pero su funnel (pricing, ritual de onboarding por WhatsApp, modelo de comunidad) es plantilla probada de referencia.

## Reglas no negociables

1. **La culpa nunca es del médico.** El enemigo público siempre es el sistema formativo, nunca el veterinario individual. Ver `growvet_messaging_bible.md`.
2. **El MVZ es el moat.** No diluir el posicionamiento clínico en ninguna pieza.
3. **Cruzar cualquier nombre nuevo contra los paquetes de agencia existentes** (Clínica Visible, Clínica que Crece, Clínica Sistema) antes de usarlo en producto nuevo. Ya hubo una colisión real evitada a tiempo.
4. **El KPI central es el Índice de Adopción de Lenguaje** (si el mercado repite el vocabulario propietario de GrowVet en comentarios y DMs) — no seguidores ni likes.
5. **No vender el taller de USD 147 en frío.** El techo de precio probado del mercado es ~USD 47; el puente obligatorio es el webinar gratuito de diagnóstico.
6. **Nunca incluir API keys reales en prompts, código de ejemplo ni documentos.** Solo marcadores `[CONFIGURAR_LOCALMENTE]` o nombres de variables de `.env.local`. `.env.local` siempre en `.gitignore`.
7. **Un documento vivo, no archivos sueltos.** Cada decisión confirmada se refleja en el archivo correspondiente de este repo — no se crean documentos paralelos.
8. **Idioma de trabajo: español.** Toda la estrategia, copy y comunicación del proyecto es en español (LATAM).

## Cómo está organizado este repo

| Archivo/carpeta | Contenido |
|---|---|
| `ESTRATEGIA.md` | Teoría GrowVet, escalera de evolución de clínica, 4 fases, framework de posicionamiento |
| `marca_growvet.md` | Diccionario propietario GV-01→GV-16, identidad verbal |
| `growvet_messaging_bible.md` | Cadena del enemigo público, reglas de tono, ángulos de venta |
| `decisiones_pendientes.md` | Las 5 decisiones que bloquean avance — **revisar siempre primero** |
| `aprendizajes.md` | Principios validados del proyecto |
| `ROADMAP.md` | Las 8 etapas de implementación y estado actual |
| `Oferta/` | Escalera de ofertas, workshop $147, paquetes de agencia, webinar |
| `Contenido/` | Narrativa documental, sistema de carruseles, matriz de contenido |
| `ManyChat_Flows/` | Automatizaciones, keywords, secuencias de filtrado por rol |
| `Canales/` | Configuración de cuentas (IG x2, TikTok, Facebook) |
| `VetAI/` | Spec técnica completa de VetAI CRM/Copilot |
| `Identidad_Visual/` | Sistema de color, tipografía, kit de logo |
| `business_plan/` | Modelo de negocio, pricing, prospectos |
| `expediente/` | Dashboards HTML maestros (documento vivo visual — ver nota abajo) |
| `.claude/skills/` | Skills que cualquier sesión de Claude Code carga sola al abrir este repo: `cerebro-ofertas` (frameworks de oferta, pricing y captación) y `stories-secuencias` (sistema de stories de Instagram) |

## Nota sobre los HTML del expediente

Varias piezas de texto **literal y extenso** (definiciones completas GV-02 a GV-08, guiones slide-a-slide de los 8 carruseles, copy completo del offer canvas, manifiesto de venta de 10 partes, landing del webinar) viven hoy en dashboards HTML producidos en sesiones previas de Claude.ai y **no han sido migrados palabra por palabra a este repo** para evitar versiones inexactas reconstruidas de memoria. Cada archivo `.md` de este repo indica cuál es el HTML fuente cuando aplica. Si vas a trabajar sobre esas piezas, pide el HTML original o pide a Claude que lo regenere fielmente antes de asumir que el `.md` es la versión completa.

## Para Claude Code, específicamente
- Antes de escribir código de VetAI, lee `VetAI/VETAI_SPEC.md` completo y entra en Plan Mode.
- No asumas decisiones marcadas como pendientes en `decisiones_pendientes.md` — pregúntale a Gustavo.
- Los entregables de estrategia/marca/contenido son Markdown en este repo. Los entregables de código (VetAI) tendrán su propio repo cuando arranque el desarrollo — este repo solo aloja la spec.
