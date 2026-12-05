import { useEffect, useMemo, useState } from "react";
import { carta, notaPrecios, type Categoria, type Plato } from "../content/carta";
import { fotosCategorias, negocio } from "../content/sitio";
import { anclaPlato, normalizar, precio as precio_, textoPrecio, whatsappPlato } from "../lib/util";
import { existeFoto, Foto } from "./Foto";
import { IconoBuscar, IconoCerrar, IconoDescarga, IconoWhatsApp } from "./Iconos";
import { Pendiente } from "./Pendiente";

// Rutas relativas: el sitio funciona en la raíz del dominio o en una subcarpeta.
const base = "";
const totalPlatos = carta.reduce((n, c) => n + c.items.length, 0);

const coincide = (p: Plato, q: string) =>
  normalizar(`${p.nombre} ${p.descripcion ?? ""}`).includes(q);

export function Carta() {
  const [busqueda, setBusqueda] = useState("");
  const [activa, setActiva] = useState(carta[0].id);
  const q = normalizar(busqueda.trim());

  const filtrada = useMemo<Categoria[]>(
    () =>
      q
        ? carta
            .map((c) => ({ ...c, items: c.items.filter((p) => coincide(p, q)) }))
            .filter((c) => c.items.length > 0)
        : carta,
    [q],
  );
  const encontrados = filtrada.reduce((n, c) => n + c.items.length, 0);

  // Marca en la barra la categoría que se está leyendo.
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entradas) => {
        const visible = entradas.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActiva(visible.target.id.replace("cat-", ""));
      },
      { rootMargin: "-140px 0px -60% 0px" },
    );
    document.querySelectorAll("[data-categoria]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [filtrada]);

  // Mantiene visible el botón de la categoría activa en la barra horizontal.
  useEffect(() => {
    const chip = document.getElementById(`chip-${activa}`);
    const barra = chip?.parentElement?.parentElement;
    if (chip && barra) {
      const izq = chip.offsetLeft - barra.clientWidth / 2 + chip.clientWidth / 2;
      barra.scrollTo({ left: izq, behavior: "smooth" });
    }
  }, [activa]);

  // Al llegar desde el carrusel con una búsqueda activa, se limpia para que el plato exista.
  useEffect(() => {
    const f = () => {
      if (location.hash.startsWith("#plato-")) setBusqueda("");
    };
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);

  let grupoAnterior: string | undefined;

  return (
    <section id="carta" aria-labelledby="titulo-carta" className="sobre-claro trama-clara bg-crema">
      <div className="contenedor pt-16 sm:pt-24">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="eyebrow text-rocoto">{totalPlatos} preparaciones</p>
            <h2 id="titulo-carta" className="mt-2 text-5xl font-semibold tracking-tight text-tinta sm:text-6xl">
              Nuestra carta
            </h2>
            <p className="mt-4 max-w-xl text-lg text-tinta-suave">
              Entradas frías y calientes, platos de fondo, sopas, opciones vegetarianas, postres y jugos naturales.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {negocio.cartaPdf ? (
              <a href={base + negocio.cartaPdf} download className="btn-rocoto">
                <IconoDescarga />
                Descargar carta (PDF)
              </a>
            ) : (
              <Pendiente className="max-w-xs">¿Existe la carta en PDF? Si la envían, se agrega un botón de descarga.</Pendiente>
            )}
          </div>
        </div>

        <div className="mt-8 max-w-xl">
          <label htmlFor="buscar-plato" className="mb-2 block text-sm font-semibold text-tinta">
            Buscar en la carta
          </label>
          <div className="relative">
            <IconoBuscar className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-tinta-suave" />
            <input
              id="buscar-plato"
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Ej.: ceviche, chaufa, camarones…"
              autoComplete="off"
              className="h-14 w-full rounded-full border border-tinta/20 bg-white pl-12 pr-12 text-base text-tinta shadow-sm placeholder:text-tinta-suave/70 focus:border-rocoto focus:outline-none focus-visible:outline-rocoto-oscuro"
            />
            {busqueda && (
              <button
                type="button"
                onClick={() => setBusqueda("")}
                aria-label="Borrar búsqueda"
                className="absolute right-2 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-tinta-suave hover:bg-tinta/5"
              >
                <IconoCerrar className="h-5 w-5" />
              </button>
            )}
          </div>
          <p className="mt-2 min-h-[1.5rem] text-sm text-tinta-suave" aria-live="polite">
            {q ? (encontrados === 1 ? "1 plato encontrado" : `${encontrados} platos encontrados`) : ""}
          </p>
        </div>
      </div>

      {/* Navegación por categorías */}
      <nav
        aria-label="Categorías de la carta"
        className="sticky top-16 z-30 mt-4 border-y border-tinta/10 bg-crema/95 backdrop-blur lg:top-[4.5rem]"
      >
        <div className="contenedor overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <ul className="flex gap-2 py-3">
            {filtrada.map((c) => (
              <li key={c.id} id={`chip-${c.id}`} className="shrink-0">
                <a
                  href={`#cat-${c.id}`}
                  aria-current={activa === c.id ? "location" : undefined}
                  className={`inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors ${
                    activa === c.id ? "bg-rocoto text-white" : "bg-white text-tinta ring-1 ring-tinta/10 hover:bg-crema-2"
                  }`}
                >
                  {c.titulo}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="contenedor pb-20 pt-8 sm:pb-28">
        {filtrada.length === 0 && (
          <div className="rounded-3xl bg-white p-8 text-center ring-1 ring-tinta/10">
            <p className="font-titulo text-2xl">No encontramos “{busqueda}” en la carta.</p>
            <p className="mt-2 text-tinta-suave">Prueba con otra palabra o pregúntanos directamente.</p>
            <a href={whatsappPlato(busqueda)} target="_blank" rel="noopener" className="btn-rocoto mt-5">
              <IconoWhatsApp />
              Consultar por WhatsApp
            </a>
          </div>
        )}

        {filtrada.map((c, i) => {
          const nuevoGrupo = c.grupo && c.grupo !== grupoAnterior;
          grupoAnterior = c.grupo;
          const banner = `categorias/${c.id}`;
          const simples = c.items.every((p) => p.simple || !p.descripcion);
          return (
            <div key={c.id} className={i === 0 ? "" : "mt-16"}>
              {nuevoGrupo && (
                <p className="mb-6 flex items-center gap-4 font-titulo text-xl italic text-rocoto first:mt-0">
                  {c.grupo}
                  <span className="greca greca-roja h-[10px] flex-1 opacity-70" aria-hidden="true" />
                </p>
              )}
              <section
                id={`cat-${c.id}`}
                data-categoria
                aria-labelledby={`t-${c.id}`}
                
              >
                <div className="grid gap-5 border-b-2 border-tinta pb-4 lg:grid-cols-[1fr_minmax(0,34rem)] lg:items-end lg:gap-10">
                  <div className="lg:pb-1">
                    <h3 id={`t-${c.id}`} className="text-3xl font-semibold tracking-tight sm:text-4xl">
                      {c.titulo}
                    </h3>
                    {c.nota && <p className="mt-1 text-sm font-medium text-tinta-suave">{c.nota}</p>}
                  </div>
                  {fotosCategorias.usar && existeFoto(banner) && !q && (
                    <div className="-order-1 overflow-hidden rounded-2xl bg-crema-2 lg:order-none">
                      <Foto
                        clave={banner}
                        alt=""
                        sizes="(min-width: 1024px) 544px, 100vw"
                        className="aspect-[1364/448] h-auto w-full object-cover"
                      />
                    </div>
                  )}
                </div>
                <ul
                  className={
                    simples
                      ? "mt-2 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3"
                      : "mt-2 grid gap-x-12 lg:grid-cols-2"
                  }
                >
                  {c.items.map((p) => (
                    <PlatoFila key={p.id} p={p} compacto={simples} />
                  ))}
                </ul>
              </section>
            </div>
          );
        })}

        <div className="mt-16 flex flex-col gap-4 border-t border-tinta/15 pt-6 text-sm text-tinta-suave sm:flex-row sm:items-center sm:justify-between">
          <p>{notaPrecios}</p>
          <a href={negocio.cartaEnLinea} target="_blank" rel="noopener" className="font-semibold text-rocoto-oscuro underline underline-offset-4">
            Ver la carta en línea
          </a>
        </div>
      </div>
    </section>
  );
}

function PlatoFila({ p, compacto }: { p: Plato; compacto: boolean }) {
  const precio = p.variantes ? null : textoPrecio(p);
  return (
    <li id={anclaPlato(p.id)} className={`plato -mx-3 rounded-xl px-3 ${compacto ? "py-3" : "py-5"} border-b border-tinta/10`}>
      <div className="flex items-baseline gap-3">
        <h4 className={`${compacto ? "text-base font-semibold" : "font-titulo text-xl font-semibold"} leading-snug`}>{p.nombre}</h4>
        <span className="mb-1 min-w-[1.5rem] flex-1 border-b border-dotted border-tinta/30" aria-hidden="true" />
        {precio && (
          <p className={`shrink-0 text-right text-lg font-semibold tabular-nums ${p.precio === null ? "text-sm italic text-tinta-suave" : "text-rocoto-oscuro"}`}>
            {precio}
          </p>
        )}
      </div>
      {(p.descripcion || p.variantes || !compacto) && (
        <div className="mt-1.5 flex items-start justify-between gap-4">
          <div>
            {p.descripcion && <p className="text-[0.95rem] leading-relaxed text-tinta-suave">{p.descripcion}</p>}
            {p.variantes && (
              <ul className="flex flex-wrap gap-x-5 gap-y-0.5 text-[0.95rem]">
                {p.variantes.map((v) => (
                  <li key={v.etiqueta}>
                    <span className="text-tinta-suave">{v.etiqueta}</span>{" "}
                    <span className="font-semibold tabular-nums text-rocoto-oscuro">{precio_(v.precio)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {!compacto && (
            <a
              href={whatsappPlato(p.nombre)}
              target="_blank"
              rel="noopener"
              aria-label={`Consultar por ${p.nombre} en WhatsApp`}
              title="Consultar por WhatsApp"
              className="-mr-2 -mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-verde transition-colors hover:bg-verde/10"
            >
              <IconoWhatsApp className="h-5 w-5" />
            </a>
          )}
        </div>
      )}
    </li>
  );
}
