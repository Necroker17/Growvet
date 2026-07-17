# Motor de Inteligencia de Anamnesis

## Problema clínico
Los tutores (dueños de mascota) frecuentemente son inconsistentes en la anamnesis: ocultan líneas de tiempo, omiten medicamentos o eventos, minimizan síntomas por razones económicas, o esconden eventos traumáticos. Este es un **problema clínicamente importante**, no un detalle de UX — la plataforma debe señalarlo proactivamente, no solo transcribir.

## Cinco categorías de alerta
1. **Deriva temporal** — inconsistencias en cuándo ocurrieron los síntomas o eventos
2. **Contradicción conductual** — descripciones del comportamiento del animal que no cuadran entre sí
3. **Omisión de medicación** — medicamentos administrados que no se mencionan espontáneamente
4. **Minimización financiera** — el tutor resta gravedad a síntomas por preocupación de costo
5. **Ocultamiento / trauma** — eventos que el tutor evita mencionar por razones emocionales

Cada categoría incluye escenarios clínicos reales, señales de referencia cruzada, y preguntas de re-interrogación calibradas para que el veterinario las use en consulta.

## Módulos del pipeline original (diseño Copilot)
```
Captura multimodal → Análisis clínico → Motor IA → Copiloto activo → Documentación/seguimiento
```

## Cámara en el MVP
No es requerida para el MVP de transcripción por voz, pero se justifica de inmediato después por **OCR de resultados de laboratorio en papel** — muy común en el contexto LATAM.

## Asset visual
`Diseño_sin_título.pdf` (en el proyecto): ilustración del pipeline tutor + mascota → clínica → consulta con captura de voz → análisis IA → registros.

## Documentos relacionados
- `VETAI_SPEC.md` · `stack_tecnico.md`
