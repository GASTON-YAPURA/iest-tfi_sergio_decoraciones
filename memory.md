# MEMORY: estado y decisiones de Sergio Decoraciones

Este archivo es la memoria del proyecto. La IA (o quien retome el trabajo) lo lee al empezar una sesión para saber en qué punto está todo y qué se decidió, sin tener que repetirlo. Se actualiza cada vez que se termina una etapa o se toma una decisión nueva.

## Resumen

Sitio web para **Sergio Decoraciones**, emprendimiento de decoración y terminaciones de interiores y exteriores en Tinogasta, Catamarca. Hoy Sergio consigue clientes solo por WhatsApp y llamadas, y no tiene redes sociales ni sitio. El sitio funciona como vidriera: muestra trabajos terminados y servicios, y lleva a consultar por WhatsApp, por llamada o con un formulario. Incluye un panel privado donde Sergio ve las consultas recibidas.

Stack: Next.js (React) + PostgreSQL (Neon) + GitHub + Vercel.

## Estado actual

| Parte | Estado |
|---|---|
| Identidad de marca (logo, paleta, tipografías) | Hecha: `IDENTIDAD-MARCA.md` |
| Especificaciones (`01` a `10` y `AGENTS.md`) | Hechas |
| `Legends.md`, `Memory.md` y `Commits.md` | Hechos |
| Código del sitio | Etapas 8 a 15 completas: panel privado `/admin` con secciones separadas, modo claro/oscuro, logos por tema y pie con crédito y degradado |
| SEO y calidad (Etapa 8) | Hechos: `lib/sitio.js`, `robots.txt`, `sitemap.xml`, metadatos por página, contraste, lista de seguridad y pruebas |
| Fotos de trabajos en la base (Etapa 9) | Hechas: tabla `trabajo_fotos`, `/api/trabajos/[id]/foto`, importación con `npm run db:fotos`, galería y visor con varias fotos |
| Panel completo de consultas y trabajos (Etapa 9) | Hecho: consultas (buscar, filtrar, paginar, archivar, restaurar, borrar y exportar PDF) y trabajos (CRUD, varias fotos con texto alternativo y orden, compresión en el navegador, ocultar/mostrar y borrar con confirmación); las mutaciones revalidan inmediatamente el inicio y la galería pública |
| Ingreso del panel | Hecho: el formulario permite mostrar u ocultar la contraseña con un botón accesible |
| Regreso al panel desde el sitio | Hecho: «Panel admin» aparece junto a «Contacto» solo con una sesión válida; el menú del sitio permite revisar la página pública sin cerrar sesión |
| Servicios adicionales para trabajos | Hecho: se crean en la sección Servicios, con nombre, detalle y descripción; aparecen como fichas en `/servicios` y se pueden asignar como categoría a trabajos. Crear un trabajo o un servicio no crea el otro. Se pueden ocultar y volver a mostrar; el borrado se bloquea mientras haya trabajos asociados.  |
| Modo claro/oscuro | El servidor arranca siempre en claro, aplica `data-tema` desde la cookie y el botón del encabezado guarda la preferencia; en oscuro se invierten fondo/texto con la misma paleta | Es todo el sitio, se recuerda entre visitas y no agrega colores ni librerías |
| Pie con crédito y degradado | El pie muestra «© 2026 - Yapura Gaston - Tec. Sup en Desarrollo de Software - 3er Año» y usa un degradado de Negro Carbón a Ocre Profundo con las variables de marca, también en modo oscuro | No agrega colores nuevos y el crédito aparece en todas las páginas del sitio |
| Declaración de IA | Hecha: `docs/DECLARACION-IA.md` y `multimedia/FICHAS-IA.md` (fotos con prompts de ChatGPT e imágenes de Gemini) |
| Publicación en Vercel | Pendiente: variables de entorno, contraseña definitiva y deploy con HTTPS |
| Modo claro/oscuro | Hecho: botón en el encabezado (visible en móvil), preferencia en localStorage + cookie, logos blancos en modo oscuro y solo colores de marca. 113 pruebas y build correctos |
| Pie con crédito y degradado | Hecho: texto «© 2026 - Yapura Gaston - Tec. Sup en Desarrollo de Software - 3er Año» y degradado carbón → ocre en `app/layout.js` y `app/globals.css` | Se validó con pruebas y build |
| Informe escrito del TP | Pendiente |

**Próximo paso:** publicar en Vercel con las variables de entorno.

## Decisiones tomadas

| Tema | Decisión | Motivo |
|---|---|---|
| Regreso al panel | El menú consulta `/api/admin/sesion` y solo muestra «Panel admin» con sesión válida; volver a `/admin` abre la sección de consultas | Permite revisar trabajos publicados desde el sitio y regresar al panel sin usar la flecha Atrás ni exponer el enlace a visitantes |
| Servicios adicionales | Se guardan con identificadores `extra-<id>`; el filtro de Trabajos los muestra si hay un trabajo visible y `/servicios` agrega sus fichas descriptivas. Las seis fichas originales se mantienen | Sergio clasifica nuevos trabajos y explica nuevos servicios a clientes |
| Actualización de trabajos públicos | Las rutas del panel invalidan `/` y `/trabajos` después de cada cambio exitoso en el trabajo o sus fotos | Las páginas usan regeneración cada hora, pero las modificaciones del panel deben verse en la siguiente visita sin esperar |
| Stack | React con Next.js, PostgreSQL en Neon, GitHub y Vercel | Se mantiene el stack del emprendimiento modelo (Ursus), que ya se tenía planeado usar |
| Estilos | CSS con variables, sin Tailwind ni Bootstrap | Colores y tipografías se escriben una sola vez en `globals.css` |
| Contacto | WhatsApp con mensaje prellenado, botón de llamada y formulario | Es como los clientes llegan hoy a Sergio |
| Precios | No se publican; marcador `$ 0` | Se consultan por WhatsApp o llamada |
| Número de WhatsApp y teléfono | Número real `+54 9 3837 436660` en `lib/contacto.js` | Centralizado para WhatsApp y llamadas |
| Panel privado | Entrada por `/admin`, noindex en buscadores y enlace visible en el menú solo con sesión activa | Sergio ve las consultas sin tocar la base de datos y puede regresar desde la página pública |
| Acceso al panel | Un solo usuario; contraseña como hash bcrypt en variables de entorno; sesión de 8 horas; 5 intentos fallidos cada 15 minutos | No hace falta una tabla de usuarios |
| Acceso a la base | `@neondatabase/serverless` | Driver oficial de Neon, compatible con Vercel y con consultas parametrizadas |
| Carga de trabajos | Desde el panel privado, con título, servicio, descripción, visibilidad y varias fotos guardadas en la base | Sergio puede corregir sus trabajos sin tocar código ni la base |
| Fotos de trabajos | Se guardan como `BYTEA` en la tabla `trabajo_fotos` y se sirven por `/api/trabajos/[id]/foto?foto=`; los originales quedan en `multimedia/trabajos/` como respaldo | No hace falta un servicio externo ni una carpeta pública; entran en el deploy de Vercel |
| Varias fotos por trabajo | La primera (el `orden` más bajo) es la portada de la tarjeta; el visor muestra el resto con flechas y contador | Un trabajo suele tener más de una foto y se aprovecha el mismo formulario |
| Consultas archivadas | Se archivan sin borrar y se pueden restaurar; el borrado definitivo solo se permite desde las archivadas, con confirmación | Evita perder consultas por un clic y mantiene limpia la lista principal |
| Búsqueda y filtros del panel | Se resuelven en la base con parámetros y se reflejan en la dirección (`buscar`, `estado`, `pagina`); el PDF usa los mismos filtros | El panel funciona sin JavaScript y el enlace se puede compartir o recargar sin perder el estado |
| Exportación de consultas | PDF armado en el servidor con `pdf-lib`, sin guardar archivos: tabla A4 con cabecera de marca, acentos, paginado y nombre con la fecha | Se lee e imprime mejor que el CSV desde el celular y no depende de Excel |
| Carga de fotos desde el panel | El navegador achica a 1600 px y comprime a JPG por debajo de 1,5 MB; el servidor vuelve a leer el tipo real, el peso y las medidas | Evita subir archivos enormes o disfrazados y no depende de la extensión |
| Límites de las fotos | Hasta 12 por trabajo y al menos una siempre; el texto alternativo va de 5 a 200 caracteres | Mantiene liviana la base y obliga a describir cada foto |
| Orden de los trabajos | Los más nuevos aparecen primero; no hay orden manual | El orden se explica solo y evita una pantalla extra de administración |
| Nombres | La galería se llama "Trabajos" en el menú (TRABAJOS), en la dirección (`/trabajos`), en el código y en la base de datos | Un solo nombre en todo el proyecto, sin confusiones |
| Idioma del código | Español, sin tildes ni ñ | Definido en `07-CONVENCIONES.md` |
| Tipografías | Cinzel Bold para títulos, Lato Regular para textos | Cinzel es la tipografía del logo |
| Tono de voz | Cercano y respetuoso, se trata de "usted" al cliente | Definido en `IDENTIDAD-MARCA.md` |
| Texto de portada | "Decoraciones que transforman tus espacios" | El texto de ejemplo del mockup original no se usa |
| Consultas del formulario | Se validan en el navegador y otra vez en `app/api/consultas/route.js`; se guardan con SQL parametrizado y un máximo de 5 envíos por minuto por conexión | El navegador se puede manipular y hay que evitar envíos masivos |
| Hash del panel en `.env.local` | Los `$` del hash bcrypt se guardan escapados (`\$`) solo en `.env.local`; en Vercel se cargan tal cual | Next expande las variables al leer `.env.local` y, sin escapar, el hash llega incompleto |
| Prueba en el celular con `next dev` | La IP de la computadora se carga en `ORIGENES_DESARROLLO` dentro de `.env.local` y `next.config.mjs` la pasa a `allowedDevOrigins` | Next bloquea los archivos de desarrollo pedidos desde otro origen, y sin eso el menú y los demás botones no responden en el celular |
| Dirección pública y SEO | `lib/sitio.js` toma `SITIO_URL`; si no está, usa la URL del proyecto en Vercel; si tampoco, `http://localhost:3000`. De ahí salen las canónicas, `robots.txt`, el sitemap y la imagen para compartir | Un solo lugar para cambiar la dirección cuando el sitio se publique, sin inventar un dominio |
| Pie de página | `body` en columna flex con `min-height: 100dvh`, `main` con `flex: 1 0 auto` y encabezado y pie sin encogerse | El pie queda abajo en las páginas cortas del panel sin fijar alturas a mano |
| Declaración de IA | El monograma SD se generó con IA y cada logo se armó en Canva; las seis fotos de muestra se generaron con **Gemini** a partir de prompts de **ChatGPT**; los textos visibles los escribió el autor | Cumple el principio 8 de la Constitución y deja claro qué es de muestra |

## Fuera de alcance (por ahora)

Pago online, cuentas de clientes, tienda, precios publicados, redes sociales integradas y orden manual de los trabajos.

## Pendientes

- **Datos reales:** reemplazar el teléfono de muestra, cargar los trabajos reales de Sergio con sus fotos y reemplazar las imágenes de muestra. Al reemplazar las fotos, actualizar `multimedia/FICHAS-IA.md` y quitar la leyenda de `/trabajos`.
- **Prueba en el celular:** si cambia la red, actualizar la IP en `ORIGENES_DESARROLLO` dentro de `.env.local` y reiniciar `npm run dev`.
- **Variables en Vercel:** cargar `DATABASE_URL`, `ADMIN_USUARIO`, `ADMIN_CLAVE_HASH`, `SESION_SECRETA` y `SITIO_URL` al publicar (Etapa 8).
- **Contraseña del panel:** ya se cambió la clave temporal; al publicar hay que cargar el hash definitivo en `ADMIN_CLAVE_HASH` de Vercel.
- **Publicación:** desplegar en Vercel con HTTPS y después probar en celular, tablet y computadora, medir PageSpeed y confirmar que `/admin` no aparece en Google.

## Reglas que no se rompen

- Una tarea de `08-TAREAS.md` por vez, en orden, y se marca con `[x]` al terminar.
- Colores y tipografías siempre con variables CSS, nunca escritos a mano.
- El logo se usa desde `public/img/marca/`, sin modificarlo.
- La base de datos se usa solo desde `lib/db.js` y con parámetros SQL.
- La sesión se verifica con `lib/sesion.js` en toda página y ruta de `admin/`.
- Si el código y un `.md` no coinciden, primero se edita el `.md`.

## Historial de cambios

| Fecha | Cambio |
|---|---|
| 03/11/2026 | Etapa 13: los servicios personalizados se pueden ocultar/mostrar y borrar; ocultos fuera de `/servicios` pero presentes en el panel; borrado bloqueado con trabajos asociados; migración aplicada y verificada; 111 pruebas y build correctos |
| 03/11/2026 | Etapa 12: panel organizado en Consultas, Trabajos y Servicios; alta de trabajos y servicios separada; el selector de trabajo mantiene los servicios existentes; 111 pruebas y build correctos |
| 03/11/2026 | Etapa 11: servicios personalizados con detalle y descripción en la página `/servicios`; migración idempotente y validaciones añadidas, 109 pruebas y build correctos |
| 03/11/2026 | Etapa 10: catálogo de servicios adicionales reutilizables para trabajos; alta protegida, etiquetas y filtros públicos; corregido el `RETURNING` del alta/edición, 107 pruebas y build correctos; se mantienen las seis fichas fijas de `/servicios` |
| 03/11/2026 | Acceso de regreso al panel en el menú público solo con sesión activa; ruta de estado de sesión sin exponer datos; 102 pruebas y build correctos |
| 03/11/2026 | Corrección del panel de trabajos: invalidación de caché del inicio y la galería tras altas, ediciones, cambios de fotos, visibilidad y borrados; 101 pruebas y build correctos |
| 03/11/2026 | Etapa 9: el ingreso al panel permite mostrar u ocultar la contraseña con un control accesible; 100 pruebas y build correctos |
| 02/11/2026 | Etapa 9: la exportación de consultas pasó de CSV a PDF (`pdf-lib` en el servidor, tabla A4 con cabecera de marca, acentos, paginado y nombre con fecha); 99 pruebas y build correctos |
| 02/11/2026 | Etapa 9: panel de trabajos completo (`/admin/trabajos`, API de alta/edición/borrado, fotos con texto alternativo y orden, compresión en el navegador, ocultar/mostrar y borrar con confirmación); 99 pruebas y build correctos |
| 02/11/2026 | Etapa 9: consultas completas en el panel (búsqueda, filtros, paginado de a 10, resumen, archivar/restaurar, borrado definitivo, respuesta editable por WhatsApp y PDF con los filtros) |
| 01/11/2026 | Etapa 9: las fotos de los trabajos pasaron a la base (`trabajo_fotos`), se importaron con `npm run db:fotos`, se sirven por `/api/trabajos/[id]/foto`, el visor muestra varias fotos con flechas y contador y `public/img/trabajos/` se vació; fichas de IA actualizadas (Gemini + ChatGPT) |
| 31/10/2026 | Declaración de IA: `docs/DECLARACION-IA.md`, `multimedia/FICHAS-IA.md`, nota en `docs/00 - IDENTIDAD-MARCA.md` y leyenda "Fotos de muestra generadas con IA" en `/trabajos` |
| 31/10/2026 | Etapa 8: SEO completo (`lib/sitio.js`, `robots.js`, `sitemap.js`, canónicas y Open Graph por página), revisión de seguridad, contraste y `test/seo.test.js` (63 pruebas) |
| 31/10/2026 | Pie de página: `body` en columna flex y `main` con `flex: 1 0 auto` para que el pie quede abajo en `/admin` y `/admin/consultas` |
| 28/10/2026 | Menú del celular: `allowedDevOrigins` desde `ORIGENES_DESARROLLO`, cierre con Escape, al tocar fuera, al cambiar de ruta y al pasar a escritorio; bloqueo del scroll del fondo, cruz animada en el botón y `prefers-reduced-motion` |
| 28/10/2026 | Documentación: `docs/11 - RECORRIDO DEL PROYECTO.md` con el paso a paso de las ocho etapas, el arreglo del menú y un glosario |
| 28/10/2026 | Lanzador local `ver-sitio-local.bat` + `scripts/ver-local.mjs` (ambos en `.gitignore`): doble clic para abrir el sitio, espera la respuesta del servidor, abre el navegador solo y cierra el proceso al salir; `normalizarOrigen` en `next.config.mjs` para aceptar el host con puerto o esquema |
| 28/10/2026 | Etapa 7: panel `/admin` con ingreso, `lib/acceso.js` (firma de sesión y bcrypt), `lib/sesion.js`, límite de 5 intentos cada 15 minutos, API protegida de consultas, tabla con marca de atendida, salida y pruebas |
| 28/10/2026 | Etapa 6: página `/nosotros`, formulario en `/contacto`, `lib/validacion.js`, `lib/limite.js`, `lib/consultas.js`, API `/api/consultas`, confirmación de envío y pruebas |
| 28/10/2026 | Etapa 5: API de trabajos, galería `/trabajos`, filtro por servicio, visor accesible, `GaleriaTrabajos` y pruebas del filtro |
| 27/10/2026 | Etapa 4: inicio con portada, trabajos destacados desde la base, resumen de servicios, página `/servicios`, `TarjetaTrabajo` y pruebas de servicios |
| 27/10/2026 | Etapa 3: `lib/contacto.js`, encabezado con logo, menú responsive con página activa, pie oscuro, botones de WhatsApp y llamada, botón flotante y pruebas de contacto |
| 25/10/2026 | Etapa 2: proyecto en Neon, `lib/db.js`, tablas `trabajos` y `consultas`, 6 trabajos de muestra con fotos placeholder y pruebas de base de datos |
| 25/10/2026 | Se publicó el repositorio en GitHub (`iest-tfi_sergio_decoraciones`) y se subió `main`; Etapa 1 completa |
| 24/10/2026 | Etapa 1: proyecto Next.js con App Router, variables de marca en `app/globals.css`, tipografías Cinzel y Lato con `next/font`, logos en `public/img/marca/` y primer commit local `ceb1867`; se agregó `node:test` a `03 - TECNOLOGÍAS.md` |
| 09/10/2026 | Kit de especificaciones completo y creación de `Legends.md`, `Memory.md` y `Commits.md` |
| 09/10/2026 | Se unificó el nombre "Trabajos" (menú, ruta `/trabajos`, código y base de datos); se quitó de `08-TAREAS.md` la tarea duplicada del campo `atendida` y se aclaró el comentario de `.env.local` en `04-ARQUITECTURA.md` |
