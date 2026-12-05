import { useEffect, useRef, useState } from "react";
import { google } from "../content/sitio";
import { BORRADOR, whatsapp } from "../lib/util";
import { IconoCerrar, IconoMenu, IconoWhatsApp } from "./Iconos";

// Rutas relativas: el sitio funciona en la raíz del dominio o en una subcarpeta.
const base = "";

export const mostrarOpiniones = BORRADOR || !!google.fichaUrl || google.resenasAprobadas.length > 0;

export const enlacesNav = [
  { href: "#inicio", texto: "Inicio" },
  { href: "#carta", texto: "Nuestra carta" },
  { href: "#historia", texto: "Nuestra historia" },
  ...(mostrarOpiniones ? [{ href: "#opiniones", texto: "Opiniones" }] : []),
  { href: "#visitanos", texto: "Visítanos" },
];

export function Logo({ tam = 44 }: { tam?: number }) {
  return (
    <img
      src={`${base}img/logo-128.webp`}
      srcSet={`${base}img/logo-128.webp 128w, ${base}img/logo-320.webp 320w`}
      sizes={`${tam}px`}
      width={tam}
      height={tam}
      alt=""
      className="shrink-0 rounded-full"
    />
  );
}

export function Encabezado() {
  const [abierto, setAbierto] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!abierto) return;
    const anterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const enfocables = () =>
      Array.from(panel.current?.querySelectorAll<HTMLElement>("a, button") ?? []);
    enfocables()[0]?.focus();
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAbierto(false);
      if (e.key === "Tab") {
        const els = enfocables();
        const primero = els[0];
        const ultimo = els[els.length - 1];
        if (e.shiftKey && document.activeElement === primero) {
          e.preventDefault();
          ultimo.focus();
        } else if (!e.shiftKey && document.activeElement === ultimo) {
          e.preventDefault();
          primero.focus();
        }
      }
    };
    document.addEventListener("keydown", tecla);
    return () => {
      document.body.style.overflow = anterior;
      document.removeEventListener("keydown", tecla);
      boton.current?.focus();
    };
  }, [abierto]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-tinta text-white">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-maiz focus:px-4 focus:py-2 focus:text-tinta"
      >
        Saltar al contenido
      </a>
      <div className="contenedor flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <a href="#inicio" className="flex items-center gap-3" aria-label="Roccoto, ir al inicio">
          <Logo />
          <span className="font-titulo text-[1.6rem] font-semibold leading-none tracking-tight text-white [font-variation-settings:'SOFT'_100,'WONK'_1]">
            Roccoto
          </span>
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {enlacesNav.map((e) => (
              <li key={e.href}>
                <a
                  href={e.href}
                  className="rounded-full px-3.5 py-2 text-[0.95rem] font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {e.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsapp()}
            target="_blank"
            rel="noopener"
            className="btn-maiz hidden min-h-[44px] px-5 sm:inline-flex"
          >
            <IconoWhatsApp />
            WhatsApp
          </a>
          <button
            ref={boton}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/10 lg:hidden"
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label="Abrir menú"
            onClick={() => setAbierto(true)}
          >
            <IconoMenu />
          </button>
        </div>
      </div>

      {abierto && (
        <div
          id="menu-movil"
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label="Menú"
          className="trama fixed inset-0 z-50 flex flex-col bg-tinta text-white lg:hidden"
        >
          <div className="contenedor flex h-16 items-center justify-between">
            <span className="flex items-center gap-3">
              <Logo />
              <span className="font-titulo text-[1.6rem] font-semibold">Roccoto</span>
            </span>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/10"
              aria-label="Cerrar menú"
              onClick={() => setAbierto(false)}
            >
              <IconoCerrar />
            </button>
          </div>
          <div className="greca opacity-60" aria-hidden="true" />
          <nav aria-label="Menú móvil" className="contenedor flex-1 overflow-y-auto py-6">
            <ul className="space-y-1">
              {enlacesNav.map((e) => (
                <li key={e.href}>
                  <a
                    href={e.href}
                    onClick={() => setAbierto(false)}
                    className="block rounded-xl px-3 py-3 font-titulo text-3xl font-medium hover:bg-white/5"
                  >
                    {e.texto}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="contenedor pb-8">
            <a href={whatsapp()} target="_blank" rel="noopener" className="btn-maiz w-full">
              <IconoWhatsApp />
              Escríbenos por WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
