import { useEffect, useId, useRef, useState } from "react";
import { idiomas, useIdioma } from "../i18n";
import { IconoGlobo } from "./Iconos";

/**
 * Selector de idioma: cada idioma es una página propia (/, /en/, /pt/), buena para buscadores.
 * Al cambiar se conserva la sección en la que estaba la persona (#carta, #reservas…).
 */
export function SelectorIdioma({ className = "" }: { className?: string }) {
  const { idioma, raiz, t } = useIdioma();
  const [abierto, setAbierto] = useState(false);
  const caja = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const id = useId();
  const actual = idiomas.find((i) => i.id === idioma)!;

  useEffect(() => {
    if (!abierto) return;
    const fuera = (e: PointerEvent) => !caja.current?.contains(e.target as Node) && setAbierto(false);
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAbierto(false);
        boton.current?.focus();
      }
    };
    document.addEventListener("pointerdown", fuera);
    document.addEventListener("keydown", tecla);
    caja.current?.querySelector<HTMLElement>("[aria-current]")?.focus();
    return () => {
      document.removeEventListener("pointerdown", fuera);
      document.removeEventListener("keydown", tecla);
    };
  }, [abierto]);

  return (
    <div ref={caja} className={`relative ${className}`}>
      <button
        ref={boton}
        type="button"
        aria-expanded={abierto}
        aria-controls={id}
        aria-label={`${t.encabezado.cambiarIdioma} (${actual.nombre})`}
        onClick={() => setAbierto((a) => !a)}
        className="btn-cristal min-h-[44px] gap-1.5 px-3 text-sm"
      >
        <IconoGlobo className="h-[18px] w-[18px]" />
        <span>{actual.corto}</span>
      </button>
      {abierto && (
        <ul
          id={id}
          aria-label={t.encabezado.idioma}
          className="absolute right-0 top-[calc(100%+0.5rem)] z-50 w-44 overflow-hidden rounded-2xl border border-white/10 bg-noche-900 p-1.5 shadow-[0_24px_60px_-12px_rgba(0,0,0,.9)] backdrop-blur-xl"
        >
          {idiomas.map((i) => (
            <li key={i.id}>
              <a
                href={raiz + i.carpeta || "./"}
                hrefLang={i.locale}
                lang={i.locale}
                aria-current={i.id === idioma ? "true" : undefined}
                onClick={(e) => (e.currentTarget.href = e.currentTarget.href.split("#")[0] + location.hash)}
                className={`flex min-h-[44px] items-center justify-between rounded-xl px-3 text-[0.95rem] transition-colors ${
                  i.id === idioma ? "bg-white/[0.08] font-semibold text-crema" : "text-crema-suave hover:bg-white/[0.06] hover:text-crema"
                }`}
              >
                {i.nombre}
                <span className="text-xs tracking-widest text-crema-tenue">{i.corto}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
