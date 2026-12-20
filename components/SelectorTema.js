"use client";

import { useEffect, useState } from "react";

export default function SelectorTema() {
  // El servidor siempre arranca en claro para evitar diferencias al hidratar.
  const [tema, setTema] = useState("claro");

  useEffect(() => {
    const temaActual = document.documentElement.dataset.tema;
    const temaGuardado = localStorage.getItem("tema");

    if (temaGuardado === "oscuro" || temaGuardado === "claro") {
      document.documentElement.dataset.tema = temaGuardado;
      setTema(temaGuardado);
    } else if (temaActual === "oscuro" || temaActual === "claro") {
      setTema(temaActual);
      localStorage.setItem("tema", temaActual);
    }
  }, []);

  function alternarTema() {
    const nuevoTema = tema === "oscuro" ? "claro" : "oscuro";
    document.documentElement.dataset.tema = nuevoTema;
    localStorage.setItem("tema", nuevoTema);
    document.cookie = `tema=${nuevoTema}; path=/; max-age=31536000; samesite=lax`;
    setTema(nuevoTema);
  }

  const esOscuro = tema === "oscuro";

  return (
    <button
      type="button"
      className="selector-tema"
      onClick={alternarTema}
      aria-pressed={esOscuro}
      aria-label={esOscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      title={esOscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
    >
      {esOscuro ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
        </svg>
      )}
    </button>
  );
}
