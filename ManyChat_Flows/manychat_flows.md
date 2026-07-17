# ManyChat — Flujos de Automatización

## Función
Automatiza la respuesta a keywords disparadas desde los 8 carruseles (`../Contenido/content_matrix.md`), filtra por rol (dueño de clínica vs. no-dueño), y alimenta los KPIs del funnel hacia el webinar y el taller.

## Componentes del sistema
- **Keyword triggers** por carrusel — cada pieza de contenido tiene su propia palabra clave de activación
- **Secuencias de filtrado por rol** — distinguen dueños de clínica de audiencia general antes de dirigir al siguiente paso del funnel
- **KPIs de funnel** — tasa de activación de keyword, tasa de calificación por rol, tasa de registro al webinar

## Dependencias
- La secuencia ligada al carrusel 4 y al registro del webinar **está bloqueada hasta fijar la fecha del webinar** (`../decisiones_pendientes.md` D3).

## Fuente
Los flujos completos, escritos palabra por palabra, viven en el HTML/dashboard fuente del sistema de 8 carruseles. Pendiente sincronizar el detalle completo de cada secuencia a este repo.

## Documentos relacionados
- `../Contenido/content_matrix.md` · `../Oferta/webinar.md`
