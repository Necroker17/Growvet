# VETAI_SPEC — VetAI CRM / Copilot

## Visión
Plataforma de CRM veterinario **voice-first**: sin necesidad de escribir. El sistema crea tutores (dueños de mascota), pacientes (animales) e historiales clínicos a través de conversación natural durante la consulta.

**Insight estratégico central:** el criterio clínico real de Gustavo (MVZ) es una ventaja irreemplazable frente a empresas de software que intentan construir herramientas veterinarias sin entender flujos clínicos reales ni el contexto veterinario colombiano.

## Posicionamiento frente a competencia
**Vetesoft / MIAUV** es el principal competidor incumbente en LATAM. Carece de:
- Transcripción por voz
- Detección de inconsistencia de anamnesis
- Inteligencia de hospitalización

**Estrategia recomendada:** posicionar VetAI CRM como **capa complementaria sobre el PIMS existente** en fases tempranas, no como reemplazo total.

## Arquitectura de producto
**Multi-agente modular:**
- El **CRM es el núcleo obligatorio**
- Agentes especializados (clínico, hospitalización, administrativo, DIAN/impuestos, marketing) son **add-ons pagos**

El paquete de agencia "Clínica Sistema" incluye acceso temprano al copilot — ver `../Oferta/paquetes_agencia.md`.

## Stack técnico confirmado

| Capa | Tecnología |
|---|---|
| Frontend + API | **Next.js 15** |
| Base de datos | **Supabase** (PostgreSQL + Auth + RLS + Realtime + Storage) |
| Transcripción (ES) | **Deepgram Nova-3** |
| Extracción intent/entidades | **Claude Haiku** |
| Generación SOAP + análisis de anamnesis | **Claude Sonnet** |
| TTS | **ElevenLabs** |
| Comunicación con tutores | **WhatsApp Business API** |
| Hosting | **Vercel** (frontend/API) + **Supabase Cloud** (DB/edge functions) |
| RAG / base de conocimiento | pgvector |

## Decisiones de arquitectura
- **Voz en tiempo real:** tokens temporales de Deepgram — el WebSocket vive **navegador ↔ Deepgram directo**, evitando timeouts serverless de Vercel.
- **Cloud-only:** sin entorno de desarrollo local más allá de Node.js 20+, Git y Claude Code.
- **Orden de integración deliberado:** los primeros 3 sprints usan solo Supabase (cero gasto en APIs de IA hasta validar la lógica del CRM). Las APIs de voz se integran desde el sprint 4; WhatsApp desde el sprint 8.

## Esquema de base de datos
14 tablas con políticas RLS (Row Level Security) activadas en todas. Sistema de autenticación con **4 roles**: Admin, MVZ, Auxiliar, Recepcionista.

## Plan de 10 sprints
Cada sprint tiene objetivos, prompt de inicio para Claude Code, tareas específicas y checklist de verificación de seguridad. Estructura de carpetas base:

```
/app
  /(auth)          → login, registro de clínica
  /(dashboard)     → rutas protegidas por rol
    /admin
    /mvz
    /auxiliar
    /recepcionista
/components
  /ui
  /voice
  /forms
/lib
  /supabase
  /voice
  /ai              → llamadas a Claude (SOLO server-side)
  /utils
/types
/hooks
```

**Sprint 1 — Fundación:** setup Next.js 15 + TypeScript strict, Supabase conectado, esquema de BD con migraciones, RLS activo, auth con 4 roles, layout base por rol.

*(Sprints 2–10: detalle completo vive en el documento fuente original de la especificación — pendiente de migrar íntegro a este repo antes de iniciar desarrollo.)*

## Instrucciones para Claude Code
```
Cuando inicies cada sprint:
1. Lee este documento completo primero
2. Entra en Plan Mode (Shift+Tab) antes de escribir código
3. Mapea los archivos existentes antes de crear nuevos
4. Al finalizar cada tarea, ejecuta los tests definidos
5. Verifica el checklist de seguridad antes de cerrar el sprint
6. Usa /clear entre sprints para mantener el contexto limpio
7. Nunca pidas ni uses API keys reales — usa los nombres de variables de .env.local
```

## Economía unitaria estimada
~USD 0.118–0.18 por consulta completa asistida por IA (transcripción + extracción + razonamiento).

## Regla de seguridad innegociable
**Ninguna API key real en prompts ni documentos.** Todos los credenciales usan marcadores `[CONFIGURAR_LOCALMENTE]`. `.env.local` siempre en `.gitignore`, nunca en commits.

## Documentos relacionados
- `stack_tecnico.md` · `inteligencia_anamnesis.md` · `../decisiones_pendientes.md`
