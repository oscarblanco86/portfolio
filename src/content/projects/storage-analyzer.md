---
title: Storage Analyzer
summary: Analizador de uso de disco para Linux en la terminal. Muestra de forma interactiva qué carpetas y archivos ocupan más espacio, con progreso en vivo y sin bloquear la interfaz.
problem: Cuando el disco se llena, la pregunta siempre es la misma, ¿qué está ocupando tanto espacio?, y las herramientas habituales no dan una respuesta rápida y navegable.
role: Diseño y desarrollo, construido junto a Claude Code
year: 2026
status: completado
stack: [Python, Textual, Rich, TUI, Linux, CLI]
highlights:
  - Analiza unos 462 000 archivos en ~16 s con la caché fría (SSD)
  - La memoria baja un orden de magnitud al guardar solo el árbol de carpetas
  - Solo lectura, así que se puede ejecutar con sudo sin riesgo
repo: https://github.com/oscarblanco86/StorageAnalyzer
featured: true
order: 1
---

## El problema

Cuando el disco se llena, la pregunta siempre es la misma: ¿qué está ocupando tanto espacio? Storage Analyzer responde a eso. Lo construí con Claude Code para encontrar los problemas de espacio que tenía en mi propio equipo.

## La solución

Storage Analyzer recorre el sistema de archivos una sola vez y presenta los resultados en una interfaz de terminal navegable, parecida a ncdu. Puedes ir de carpeta en carpeta ordenando de mayor a menor, consultar las carpetas y los archivos más grandes de todo el análisis y abrir cualquier ubicación en el gestor de archivos con una sola tecla.

### Funcionalidades principales

- Explorador interactivo con el porcentaje y una barra de uso para cada elemento.
- Rankings de las carpetas más grandes, ordenables por tamaño total o por contenido propio, y de los archivos más grandes.
- Mide el espacio real en disco, igual que `du`, o el tamaño aparente.
- Cuenta bien los enlaces duros y los simbólicos: no hay dobles conteos ni bucles.
- No entra en otros puntos de montaje por defecto e ignora `/proc`, `/sys`, `/dev` y `/run`.
- Modo `--report` que genera un informe en texto, útil en scripts o por SSH.
- Es de solo lectura: nunca borra ni modifica nada, así que se puede ejecutar con `sudo` sin riesgo.

## Arquitectura

- **Arquitectura desacoplada:** el motor de escaneo solo usa la biblioteca estándar y no sabe nada de la interfaz. Eso permite probarlo de forma aislada y reutilizarlo en el modo informe sin cargar la TUI.
- **Escaneo en segundo plano:** corre en un hilo aparte y envía el progreso a la interfaz cada 0,1 s, con opción de cancelarlo.
- **Recorrido iterativo con pila explícita:** evita los límites de recursión de Python en árboles de directorios muy profundos.

## Decisiones y compromisos

| Decisión | Alternativa | Por qué |
| --- | --- | --- |
| Guardar solo el árbol de carpetas y leer los archivos al abrir una carpeta | Guardar todos los archivos en memoria | Un disco normal tiene entre 10 y 20 veces más archivos que carpetas, así que la memoria baja aproximadamente en un orden de magnitud |
| Ranking de archivos con un min-heap | Ordenar la lista completa | La memoria es constante, sin importar cuántos archivos haya |
| Pila explícita | Recursión | Sin límites de recursión en árboles muy profundos |
| Motor solo con la biblioteca estándar | Motor acoplado a Textual | Se prueba de forma aislada y se reutiliza en el modo `--report` |

## Resultados

- **Rendimiento:** analiza unos 462 000 archivos en ~16 s con la caché fría, en un SSD.
- **Calidad:** pruebas unitarias con `unittest` (enlaces, permisos, exclusiones, cancelación…) y documentación técnica de la arquitectura.
- **Distribución:** paquete instalable con `pip` o `pipx`.

**Tecnologías:** Python 3.10+, Textual, Rich, argparse, unittest, setuptools · **Licencia:** MIT
