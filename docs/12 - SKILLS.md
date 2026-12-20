# Skills de Copilot

## Qué es una skill

Una **skill** es un conjunto de instrucciones reutilizables que le enseña a Copilot cómo resolver una tarea concreta. Puede incluir reglas, ejemplos, scripts y recursos.

Una skill se carga solo cuando corresponde al trabajo. Así, Copilot recibe contexto específico sin convertir todas las conversaciones en instrucciones largas.

## Skill recomendada para este proyecto

Este proyecto usa **Next.js con JavaScript**, no TypeScript. Por eso, la skill `typescript-setup` no corresponde al trabajo normal.

No hace falta una skill para editar páginas, componentes, estilos o documentación de Sergio Decoraciones. Copilot debe seguir directamente los archivos de `docs/` y la Constitución del proyecto.

## Skills disponibles y cuándo usarlas

| Skill | Cuándo usarla |
|---|---|
| `troubleshoot` | Investigar errores de la sesión, solicitudes lentas, problemas de herramientas o fallas al cargar personalizaciones |
| `create-canvas` | Crear un canvas de una extensión de Copilot en el ámbito de usuario, workspace o plugin |
| `record-video` | Grabar una demostración corta de una página web o aplicación con Playwright |
| `typescript-setup` | Crear o configurar un proyecto TypeScript. No aplica a este proyecto porque usa JavaScript |

## Uso práctico

- Para cambios normales del sitio: no usar una skill; leer la Constitución, la identidad, los requerimientos y las convenciones relevantes.
- Para grabar una demostración visual: usar `record-video`.
- Para investigar un error de Copilot o de una herramienta: usar `troubleshoot`.
- Para crear un canvas de una extensión: usar `create-canvas`.
- No usar `typescript-setup` porque el proyecto no usa TypeScript.
