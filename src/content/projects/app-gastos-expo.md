---
title: App de gastos con extracción por IA
summary: App móvil que convierte la foto de un ticket en un gasto categorizado en segundos.
problem: Registrar gastos a mano es tedioso, así que la gente deja de hacerlo.
role: Producto, app móvil y backend
year: 2026
status: en-desarrollo
stack: [Expo, React Native, Supabase, Python, Visión + LLM]
highlights:
  - Extracción estructurada (importe, fecha, comercio) desde una foto
  - Funciona sin conexión y sincroniza después
  - Auth y almacenamiento con Supabase
featured: true
order: 3
---

> **Plantilla.** Sustituye este contenido cuando construyas el proyecto.

## El problema

## La solución

## Arquitectura

- **App:** Expo con almacenamiento local y cola de sincronización.
- **Extracción:** modelo de visión con salida JSON validada por esquema.
- **Backend:** Supabase (auth, storage, Postgres con RLS) y edge functions.

## Decisiones y compromisos

## Resultados

## Qué aprendí / qué haría distinto
