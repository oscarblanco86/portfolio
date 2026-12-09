---
title: Asistente documental con RAG
summary: Asistente que responde preguntas sobre documentación propia citando las fuentes exactas.
problem: Encontrar información fiable en cientos de documentos lleva demasiado tiempo, y un chatbot genérico se inventa las respuestas.
role: Diseño, backend, frontend y despliegue
year: 2026
status: en-desarrollo
stack: [Python, FastAPI, Supabase, pgvector, React, LLM API]
highlights:
  - Respuestas con citas a la fuente original
  - Suite de evals para medir precisión
  - Streaming de respuestas y control de costes por consulta
featured: true
order: 3
---

> **Plantilla.** Sustituye este contenido cuando construyas el proyecto. Mantén la estructura: es lo que lee un reclutador técnico.

## El problema

Describe en 2–3 frases quién tiene el problema y por qué importa.

## La solución

Qué construiste y cómo lo usa alguien. Añade una captura o un GIF corto.

## Arquitectura

- **Ingesta:** troceado de documentos y embeddings guardados en `pgvector` (Supabase).
- **Recuperación:** búsqueda híbrida (semántica + texto completo) con reranking.
- **Generación:** el LLM responde solo con el contexto recuperado y cita las fuentes.
- **API:** FastAPI con streaming (SSE) hacia el frontend en React.

## Decisiones y compromisos

| Decisión | Alternativa | Por qué |
| --- | --- | --- |
| pgvector en Supabase | Base de datos vectorial dedicada | Un único sistema para datos, auth y vectores |
| Búsqueda híbrida | Solo semántica | Mejor con nombres propios y siglas |

## Resultados

Métricas reales: precisión en la suite de evals, latencia p95, coste por consulta.

## Qué aprendí / qué haría distinto

Lo más valioso de esta sección es la honestidad.
