import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");

function leerArchivo(ruta) {
  return readFileSync(join(raiz, ruta), "utf8");
}

test("globals.css define las variables de la marca", () => {
  const css = leerArchivo("app/globals.css");
  const variables = [
    "--color-fondo",
    "--color-principal",
    "--color-acento",
    "--color-secundario",
    "--color-acento-suave",
    "--fuente-titulos",
    "--fuente-texto",
    "--radio-borde",
  ];

  for (const variable of variables) {
    assert.match(css, new RegExp(`${variable}\\s*:`));
  }
});

test("el layout declara el idioma español y el tema por defecto claro", () => {
  const layout = leerArchivo("app/layout.js");
  assert.match(layout, /<html lang="es" data-tema=\{tema\}/);
  assert.match(layout, /=== "oscuro" \? "oscuro" : "claro"/);
});

test("el selector de tema es accesible y recuerda la preferencia", () => {
  const selector = leerArchivo("components/SelectorTema.js");
  const css = leerArchivo("app/globals.css");

  assert.match(selector, /aria-pressed=\{esOscuro\}/);
  assert.match(selector, /aria-label=\{esOscuro \? "Cambiar a modo claro" : "Cambiar a modo oscuro"\}/);
  assert.match(selector, /localStorage\.setItem\("tema", nuevoTema\)/);
  assert.match(selector, /document\.cookie = `tema=\$\{nuevoTema\}/);
  assert.match(css, /:root\[data-tema="oscuro"\]/);
  assert.match(css, /\.selector-tema:focus-visible/);
});

test("los logos del encabezado cambian segun el tema", () => {
  const layout = leerArchivo("app/layout.js");
  const css = leerArchivo("app/globals.css");

  assert.match(layout, /logo-horizontal-blanco\.png/);
  assert.match(layout, /logo-sd-blanco-transparente\.png/);
  assert.match(css, /\.logo-encabezado img\s*\{\s*display: none;/);
  assert.match(css, /:root\[data-tema="claro"\] \.logo-tema-claro\.logo-movil/);
  assert.match(css, /:root\[data-tema="oscuro"\] \.logo-tema-oscuro\.logo-movil/);
  assert.match(css, /:root\[data-tema="claro"\] \.logo-tema-claro\.logo-escritorio/);
  assert.match(css, /:root\[data-tema="oscuro"\] \.logo-tema-oscuro\.logo-escritorio/);
});

test("el pie muestra el credito de autor y el degradado de la marca", () => {
  const layout = leerArchivo("app/layout.js");
  const css = leerArchivo("app/globals.css");

  assert.match(layout, /© 2026 - Yapura Gaston - Tec\. Sup en Desarrollo de Software - 3er Año/);
  assert.match(layout, /className="pie-derechos"/);
  assert.match(layout, /logo-horizontal-blanco-transparente\.png/);
  assert.match(css, /\.pie\s*\{[^}]*background: var\(--color-principal\)/);
  assert.match(css, /:root\[data-tema="oscuro"\] \.pie\s*\{[^}]*linear-gradient\(135deg, var\(--color-fondo\), var\(--color-acento\)\)/);
  assert.match(css, /\.pie-contenido img\s*\{[^}]*width: 200px/);
  assert.match(css, /@media \(min-width: 900px\)[\s\S]*\.pie-contenido\s*\{[^}]*display: grid[^}]*grid-template-columns: repeat\(2, minmax\(0, 1fr\)\)/);
  assert.match(css, /@media \(min-width: 900px\)[\s\S]*\.pie-derechos\s*\{[^}]*grid-column: 1 \/ -1/);
  assert.match(css, /\.pie-derechos\s*\{[^}]*color: var\(--color-fondo\)/);
  assert.match(css, /:root\[data-tema="oscuro"\] \.pie-derechos\s*\{[^}]*color: var\(--color-principal\)/);
});

test("el sitio incluye animaciones suaves y respeta menos movimiento", () => {
  const css = leerArchivo("app/globals.css");

  assert.match(css, /main > \*\s*\{[^}]*animation: aparecer-contenido/);
  assert.match(css, /@keyframes aparecer-contenido/);
  assert.match(css, /@keyframes aparecer-menu/);
  assert.match(css, /\.tarjeta-trabajo:hover\s*\{[^}]*transform: translateY\(-4px\)/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*animation-duration: 0\.01ms !important/);
});

test("el scroll revela los bloques principales una sola vez", () => {
  const layout = leerArchivo("app/layout.js");
  const componente = leerArchivo("components/AnimacionScroll.js");
  const css = leerArchivo("app/globals.css");

  assert.match(layout, /<AnimacionScroll \/>/);
  assert.match(componente, /IntersectionObserver/);
  assert.match(componente, /MutationObserver/);
  assert.match(componente, /addedNodes/);
  assert.match(componente, /prepararNodo/);
  assert.match(componente, /observadorEntrada\.unobserve/);
  assert.match(css, /\.animacion-scroll-pendiente\s*\{[^}]*opacity: 0/);
  assert.match(css, /\.animacion-scroll-visible\s*\{[^}]*opacity: 1/);
});

test("OpenCode integra las skills del proyecto", () => {
  const agentes = leerArchivo("AGENTS.md");
  const configuracion = JSON.parse(leerArchivo("opencode.json"));
  const skillPrincipal = leerArchivo(
    ".opencode/skills/sergio-decoraciones/SKILL.md"
  );
  const skillMarca = leerArchivo(
    ".agents/skills/generar-componente-marca/SKILL.md"
  );
  const skillVerificacion = leerArchivo(
    ".agents/skills/verificar-criterios/SKILL.md"
  );

  assert.match(agentes, /carga la skill `sergio-decoraciones`/);
  assert.match(agentes, /carga también `generar-componente-marca`/);
  assert.match(agentes, /carga `verificar-criterios`/);
  assert.match(skillPrincipal, /^---\r?\nname: Sergio Decoraciones\r?\ndescription:/);
  assert.match(skillMarca, /^---\r?\nname: Generar componente marca\r?\ndescription:/);
  assert.match(skillVerificacion, /^---\r?\nname: Verificar criterios\r?\ndescription:/);
  assert.deepEqual(configuracion.skills, ["./.opencode/skills"]);
  assert.deepEqual(
    configuracion.permissions.map((permiso) => permiso.resource),
    [
      "sergio-decoraciones",
      "generar-componente-marca",
      "verificar-criterios",
    ]
  );
  assert.ok(
    configuracion.permissions.every(
      (permiso) => permiso.action === "skill" && permiso.effect === "allow"
    )
  );
});

test("la portada usa el titulo de la marca", () => {
  const inicio = leerArchivo("app/page.js");
  assert.match(inicio, /Decoraciones que transforman tus espacios/);
});

test("la portada cambia el monograma segun el tema", () => {
  const inicio = leerArchivo("app/page.js");
  const css = leerArchivo("app/globals.css");

  assert.match(inicio, /logo-sd-dorado\.png/);
  assert.match(inicio, /logo-sd-blanco-transparente\.png/);
  assert.match(css, /:root\[data-tema="claro"\] \.portada-logo-claro/);
  assert.match(css, /:root\[data-tema="oscuro"\] \.portada-logo-oscuro/);
  assert.match(css, /\.portada-logo\s*\{[^}]*height: 300px[^}]*width: 300px/);
  assert.match(css, /:root\[data-tema="claro"\] \.portada-logo-claro\s*\{[^}]*mix-blend-mode: multiply/);
  assert.match(css, /:root\[data-tema="claro"\] \.portada-logo-claro\s*\{[^}]*scale: 0\.82/);
  assert.match(css, /@keyframes aparecer-logo/);
  assert.match(css, /@keyframes flotar-logo/);
});

test("la portada tiene el boton Ver trabajos", () => {
  const inicio = leerArchivo("app/page.js");

  assert.match(inicio, /Ver trabajos/);
  assert.match(inicio, /href="\/trabajos"/);
  assert.equal((inicio.match(/<h1>/g) ?? []).length, 1);
});

test("el inicio muestra trabajos destacados y el resumen de servicios", () => {
  const inicio = leerArchivo("app/page.js");

  assert.match(inicio, /obtenerTrabajosDestacados/);
  assert.match(inicio, /TarjetaTrabajo/);
  assert.match(inicio, /Trabajos destacados/);
  assert.match(inicio, /SERVICIOS\.map/);
});
