---
title: lumo
summary: Terminal para Linux escrita en Rust y hecha con vibecoding en Claude Code. Tiene pestañas, una paleta fuzzy, historial en SQLite, detección de agentes de IA y un panel de estadísticas extensible.
problem: Las terminales que uso a diario no están pensadas para trabajar con agentes de IA. No muestran qué está haciendo cada agente, no permiten saltar rápido entre pestañas, archivos e historial y consumen más recursos de los necesarios.
role: Diseño del prompt y de las metas, construida junto a Claude Code
year: 2026
status: en-desarrollo
stack: [Rust, SQLite, Terminal, Linux, Claude Code]
highlights:
  - 23 MB de RAM y 0 % de CPU en reposo
  - Arranca en ~40 ms (31–55 ms) con un binario de 8,9 MB
  - Del directorio vacío al primer push en 1 h 17 min
repo: https://github.com/oscarblanco86/rusterminal
featured: true
order: 2
---

## El problema

Paso buena parte del día en la terminal con agentes de IA como Claude Code o Codex. Las terminales habituales no saben nada de esos agentes: no indican si un agente está trabajando o esperando una respuesta, y moverse entre pestañas, archivos e historial es lento. Quería una terminal ligera hecha para ese flujo.

## La solución

lumo es una terminal para Linux escrita en Rust. Antes de escribir código diseñé el prompt con métricas verificables (RAM, CPU en reposo, tamaño del binario y tiempo de arranque), y Claude Code construyó la terminal hasta cumplirlas.

### Funcionalidades principales

- Pestañas arriba o en un panel lateral (`[tabs] position = "left"`).
- Paleta fuzzy para saltar entre pestañas, agentes de IA, archivos e historial.
- Historial de comandos guardado en SQLite.
- Detecta el estado de agentes como Claude Code o Codex.
- Panel de estadísticas (agentes, comandos, CPU, RAM, lumo) con una API para extensiones: un comando externo (`[[stats.extension]]`) o un trait en Rust.

## Cómo se construyó

1. Empecé por la pregunta "¿cuál sería un prompt correcto?" y fijé metas medibles antes de escribir una línea de código.
2. Claude Code generó la arquitectura y la implementación, verificando el render sin pantalla.
3. En una segunda sesión agregué el panel lateral de pestañas, el panel de estadísticas y su API de extensiones.
4. Al final volví a medir todo contra las metas.

El recap completo, con capturas, los pasos, las decisiones y las lecciones, está [en esta página](https://claude.ai/artifact/MveKGerzLdqtqLzJ9tdXHG).

## Resultados

| Métrica | Resultado |
| --- | --- |
| RAM | 23 MB |
| CPU en reposo | 0 % |
| Binario | 8,9 MB |
| Arranque | 31–55 ms |

- **Calidad:** Clippy no da avisos y los tests pasan.
- **Tiempo:** del directorio vacío al primer push en 1 h 17 min.

## Pendiente

- Menú de configuración dentro de la paleta.
- Extensión de estadísticas para el consumo de tokens.
