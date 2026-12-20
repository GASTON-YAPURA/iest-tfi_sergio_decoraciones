//---
name: Sergio Decoraciones
description: Aplica el flujo de trabajo, las reglas de marca y la validacion de Sergio Decoraciones en toda tarea del proyecto.
//---

# Skill: sergio-decoraciones

Usa esta skill para cualquier cambio en el proyecto Sergio Decoraciones.

## Flujo obligatorio

1. Lee `docs/CONSTITUCION.md` completo.
2. Lee los documentos de `docs/` que correspondan al cambio.
3. Si algo no esta claro, pregunta antes de inventar.
4. Revisa el codigo y el estado actual antes de editar.
5. Para cambios de interfaz, carga la skill `generar-componente-marca`.
6. Para validar criterios, carga la skill `verificar-criterios`.
7. Ejecuta `npm test` y `npm run build` antes de finalizar.
8. Revisa `git status` y no incluyas archivos ajenos al cambio.

## Reglas del proyecto

- Usa Next.js con React y JavaScript; no agregues TypeScript.
- Usa las variables CSS de `docs/00 - IDENTIDAD-MARCA.md`.
- Usa los logos desde `public/img/marca/` sin modificar ni reconstruirlos.
- Lee el numero de WhatsApp y telefono solo desde `lib/contacto.js`.
- Usa SQL parametrizado solo desde `lib/db.js`.
- Verifica sesiones solo desde `lib/sesion.js`.
- Escribe nombres de codigo en español, sin tildes.
- Usa la palabra "trabajos", nunca "proyectos".
- No agregues secretos, pagos, tiendas, cuentas de clientes ni tecnologias fuera del stack aprobado.

## Skills relacionadas

- `generar-componente-marca`: cambios visuales, componentes, responsive y accesibilidad.
- `verificar-criterios`: revision final de constitucion, seguridad, marca y arquitectura.

Carga estas skills con el tool `skill` usando su ID exacto.
