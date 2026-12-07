import { useEffect, useRef, useState } from "react";
import { google } from "../content/sitio";
import { useIdioma } from "../i18n";
import { BORRADOR, whatsapp } from "../lib/util";
import { IconoCerrar, IconoMenu, IconoWhatsApp } from "./Iconos";
import { SelectorIdioma } from "./SelectorIdioma";

export const mostrarOpiniones = BORRADOR || !!google.fichaUrl || google.resenasAprobadas.length > 0;

export function useEnlacesNav() {
  const { t } = useIdioma();
  return [
    { href: "#inicio", texto: t.nav.inicio },
    { href: "#carta", texto: t.nav.carta },
    { href: "#historia", texto: t.nav.historia },
    { href: "#reservas", texto: t.nav.reservas },
    ...(mostrarOpiniones ? [{ href: "#opiniones", texto: t.nav.opiniones }] : []),
    { href: "#visitanos", texto: t.nav.visitanos },
  ];
}

export function Logo({ tam = 44 }: { tam?: number }) {
  // Rutas relativas: el sitio funciona en la raíz del dominio o en una subcarpeta.
  const { raiz: base } = useIdioma();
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
  const { t } = useIdioma();
  const enlacesNav = useEnlacesNav();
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
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-noche-950/75 text-crema backdrop-blur-xl">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-maiz focus:px-4 focus:py-2 focus:text-noche-950"
      >
        {t.encabezado.saltar}
      </a>
      <div className="contenedor flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <a href="#inicio" className="flex items-center gap-3" aria-label={t.encabezado.irInicio}>
          <Logo />
          <span className="font-titulo text-[1.9rem] leading-none text-crema">
            Roccoto
          </span>
        </a>

        <nav aria-label={t.encabezado.principal} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {enlacesNav.map((e) => (
              <li key={e.href}>
                <a
                  href={e.href}
                  className="rounded-full px-3.5 py-2 text-[0.92rem] font-medium text-crema-suave transition-colors hover:bg-white/[0.06] hover:text-crema"
                >
                  {e.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsapp(t.wa.consulta)}
            target="_blank"
            rel="noopener"
            aria-label={t.encabezado.escribenos}
            className="btn-cristal hidden min-h-[44px] w-11 px-0 sm:inline-flex"
          >
            <IconoWhatsApp />
          </a>
          <a href="#reservas" className="btn-maiz hidden min-h-[44px] px-5 sm:inline-flex">
            {t.encabezado.reservar}
          </a>
          <SelectorIdioma />
          <button
            ref={boton}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-crema hover:bg-white/10 lg:hidden"
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={t.encabezado.abrirMenu}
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
          aria-label={t.encabezado.menu}
          className="fixed inset-0 z-50 flex flex-col bg-noche-950 text-crema lg:hidden"
        >
          <div className="contenedor flex h-16 items-center justify-between">
            <span className="flex items-center gap-3">
              <Logo />
              <span className="font-titulo text-[1.9rem]">Roccoto</span>
            </span>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/10"
              aria-label={t.encabezado.cerrarMenu}
              onClick={() => setAbierto(false)}
            >
              <IconoCerrar />
            </button>
          </div>
          <div className="greca opacity-60" aria-hidden="true" />
          <nav aria-label={t.encabezado.menuMovil} className="contenedor flex-1 overflow-y-auto py-6">
            <ul className="space-y-1">
              {enlacesNav.map((e) => (
                <li key={e.href}>
                  <a
                    href={e.href}
                    onClick={() => setAbierto(false)}
                    className="block rounded-xl px-3 py-2.5 font-titulo text-4xl hover:bg-white/5"
                  >
                    {e.texto}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="contenedor grid gap-3 pb-8">
            <a href="#reservas" onClick={() => setAbierto(false)} className="btn-maiz w-full">
              {t.encabezado.reservarMesa}
            </a>
            <a href={whatsapp(t.wa.consulta)} target="_blank" rel="noopener" className="btn-cristal w-full">
              <IconoWhatsApp />
              {t.encabezado.escribenos}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
