# VetAI — Stack Técnico (detalle)

Ver también el resumen integrado en `VETAI_SPEC.md`. Este archivo existe para referencia rápida de stack sin tener que abrir la spec completa.

## Stack

| Capa | Tecnología |
|---|---|
| Frontend + API | Next.js 15 |
| Base de datos | Supabase (PostgreSQL + Auth + RLS + Realtime + Storage) |
| Transcripción (ES) | Deepgram Nova-3 |
| Extracción intent/entidades | Claude Haiku |
| Generación SOAP + análisis de anamnesis | Claude Sonnet |
| TTS | ElevenLabs |
| Comunicación con tutores | WhatsApp Business API |
| Hosting | Vercel + Supabase Cloud |
| RAG | pgvector |

## Reglas de entorno
- Cloud-only: nada de infraestructura local más allá de Node.js 20+, Git y Claude Code.
- `.env.local` en `.gitignore` siempre — nunca credenciales reales en commits, prompts o documentos.
- Llamadas a modelos de IA solo server-side (`/lib/ai`), nunca desde cliente.

## Documentos relacionados
- `VETAI_SPEC.md` · `inteligencia_anamnesis.md`
