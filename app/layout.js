import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import { Cinzel, Lato } from "next/font/google";
import BotonLlamar from "../components/BotonLlamar";
import BotonWhatsApp from "../components/BotonWhatsApp";
import MenuPrincipal from "../components/MenuPrincipal";
import SelectorTema from "../components/SelectorTema";
import { IMAGEN_COMPARTIDA, obtenerUrlSitio, TITULO_SITIO, DESCRIPCION_SITIO } from "../lib/sitio";
import "./globals.css";

// Cinzel se usa solo en titulos y Lato en textos, segun IDENTIDAD-MARCA.md.
const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--fuente-titulos-cinzel",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--fuente-texto-lato",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(obtenerUrlSitio()),
  title: TITULO_SITIO,
  description: DESCRIPCION_SITIO,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "Sergio Decoraciones",
    title: TITULO_SITIO,
    description: DESCRIPCION_SITIO,
    url: "/",
    images: [IMAGEN_COMPARTIDA],
  },
  twitter: {
    card: "summary_large_image",
    title: TITULO_SITIO,
    description: DESCRIPCION_SITIO,
    images: [IMAGEN_COMPARTIDA.url],
  },
  icons: {
    icon: "/img/marca/logo-sd-dorado.png",
  },
};

export default async function LayoutRaiz({ children: contenido }) {
  const almacenCookies = await cookies();
  const tema = almacenCookies.get("tema")?.value === "oscuro" ? "oscuro" : "claro";

  return (
    <html lang="es" data-tema={tema} className={`${cinzel.variable} ${lato.variable}`}>
      <body>
        <a className="saltar-contenido" href="#contenido">
          Saltar al contenido
        </a>

        <header className="encabezado">
          <div className="contenedor encabezado-contenido">
            <Link
              href="/"
              className="logo-encabezado"
              aria-label="Sergio Decoraciones, ir al inicio"
            >
              <Image
                src="/img/marca/logo-horizontal-principal.png"
                alt="Logo de Sergio Decoraciones"
                width={314}
                height={100}
                className="logo-escritorio logo-tema-claro"
                preload
              />
              <Image
                src="/img/marca/logo-horizontal-blanco.png"
                alt=""
                aria-hidden="true"
                width={314}
                height={100}
                className="logo-escritorio logo-tema-oscuro"
              />
              <Image
                src="/img/marca/logo-sd-dorado.png"
                alt="Monograma SD de Sergio Decoraciones"
                width={87}
                height={102}
                className="logo-movil logo-tema-claro"
                preload
              />
              <Image
                src="/img/marca/logo-sd-blanco.png"
                alt=""
                aria-hidden="true"
                width={87}
                height={102}
                className="logo-movil logo-tema-oscuro"
              />
            </Link>

            <div className="encabezado-acciones">
              <MenuPrincipal />
              <SelectorTema />
            </div>
          </div>
        </header>

        <main id="contenido">{contenido}</main>

        <footer className="pie">
          <div className="contenedor pie-contenido">
            <Image
              src="/img/marca/logo-horizontal-blanco.png"
              alt="Logo de Sergio Decoraciones"
              width={315}
              height={100}
              className="logo-pie logo-pie-tema-claro"
            />
            <Image
              src="/img/marca/logo-sd-dorado-principal.png"
              alt="Logo de Sergio Decoraciones"
              width={1143}
              height={1314}
              className="logo-pie logo-pie-tema-oscuro"
            />

            <div className="pie-contacto">
              <p>Tinogasta, Catamarca</p>
              <BotonWhatsApp clase="enlace-pie">WhatsApp</BotonWhatsApp>
              <BotonLlamar clase="enlace-pie" mostrarNumero />
            </div>

            <p className="pie-derechos">
              © 2026 - Yapura Gaston - Tec. Sup en Desarrollo de Software - 3er Año
            </p>
          </div>
        </footer>

        <BotonWhatsApp clase="boton-whatsapp-flotante" flotante />
      </body>
    </html>
  );
}
