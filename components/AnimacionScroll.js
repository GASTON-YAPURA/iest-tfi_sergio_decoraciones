"use client";

import { useEffect } from "react";

const SELECTOR_ANIMACION =
  ".seccion-encabezado, .tarjeta-trabajo, .servicio-resumen, .admin-tarjeta, .trabajo-fila, .formulario-consulta, .formulario-trabajo";

export default function AnimacionScroll() {
  useEffect(() => {
    const consultaMovimiento = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (consultaMovimiento.matches) {
      return undefined;
    }

    const contenedor = document.getElementById("contenido");

    if (!contenedor) {
      return undefined;
    }

    const elementosPreparados = new WeakSet();

    function mostrarElemento(elemento) {
      elemento.classList.remove("animacion-scroll-pendiente");
      elemento.classList.add("animacion-scroll-visible");
    }

    if (!("IntersectionObserver" in window)) {
      contenedor.querySelectorAll(SELECTOR_ANIMACION).forEach(mostrarElemento);
      return undefined;
    }

    const observadorEntrada = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            mostrarElemento(entrada.target);
            observadorEntrada.unobserve(entrada.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -8% 0px",
        threshold: 0.12,
      }
    );

    function prepararElemento(elemento) {
      if (elementosPreparados.has(elemento)) {
        return;
      }

      elementosPreparados.add(elemento);
      elemento.classList.add("animacion-scroll-pendiente");
      observadorEntrada.observe(elemento);
    }

    function prepararElementos() {
      contenedor.querySelectorAll(SELECTOR_ANIMACION).forEach(prepararElemento);
    }

    function prepararNodo(nodo) {
      if (nodo.nodeType !== 1) {
        return;
      }

      if (nodo.matches(SELECTOR_ANIMACION)) {
        prepararElemento(nodo);
      }

      nodo.querySelectorAll(SELECTOR_ANIMACION).forEach(prepararElemento);
    }

    function prepararCambios(mutaciones) {
      mutaciones.forEach((mutacion) => {
        mutacion.addedNodes.forEach(prepararNodo);
      });
    }

    prepararElementos();

    const observadorCambios = new MutationObserver(prepararCambios);

    observadorCambios.observe(contenedor, {
      childList: true,
      subtree: true,
    });

    return () => {
      observadorEntrada.disconnect();
      observadorCambios.disconnect();
    };
  }, []);

  return null;
}
