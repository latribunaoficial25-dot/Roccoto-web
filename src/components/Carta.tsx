import { useCallback, useEffect, useMemo, useState, useRef } from "react";
import { carta, notaPrecios, type Categoria, type Plato } from "../content/carta";
import { negocio } from "../content/sitio";
import { normalizar, precio as formatoPrecio, textoPrecio, whatsappPlato } from "../lib/util";
import { IconoBuscar, IconoCerrar, IconoDescarga, IconoFlecha, IconoWhatsApp } from "./Iconos";
import { Pendiente } from "./Pendiente";

const totalPlatos = carta.reduce((n, c) => n + c.items.length, 0);
const coincide = (p: Plato, q: string) => normalizar(`${p.nombre} ${p.descripcion ?? ""}`).includes(q);
const esSimple = (c: Categoria) => c.items.every((p) => p.simple || !p.descripcion);

export function Carta() {
  const [activa, setActiva] = useState(carta[0].id);
  const [busqueda, setBusqueda] = useState("");
  const q = normalizar(busqueda.trim());

  const resultados = useMemo(
    () => (q ? carta.flatMap((c) => c.items.filter((p) => coincide(p, q)).map((p) => ({ p, c }))) : []),
    [q],
  );

  // Mantiene visible la categoría elegida en la barra de pestañas.
  useEffect(() => {
    const chip = document.getElementById(`tab-${activa}`);
    const barra = chip?.parentElement;
    if (chip && barra) barra.scrollTo({ left: chip.offsetLeft - barra.clientWidth / 2 + chip.clientWidth / 2, behavior: "smooth" });
  }, [activa]);

  // Enlaces "#plato-xxx" (desde el carrusel): abre la categoría, desliza hasta el plato y lo resalta.
  const irAPlato = useCallback(() => {
    if (!location.hash.startsWith("#plato-")) return;
    const id = decodeURIComponent(location.hash.slice("#plato-".length));
    const cat = carta.find((c) => c.items.some((p) => p.id === id));
    if (!cat) return;
    setBusqueda("");
    setActiva(cat.id);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const tarjeta = document.getElementById(`plato-${id}`);
        const panel = document.getElementById(`panel-${cat.id}`);
        if (!tarjeta || !panel) return;
        const suave = !matchMedia("(prefers-reduced-motion: reduce)").matches;
        const pista = tarjeta.parentElement!;
        pista.scrollTo({ left: tarjeta.offsetLeft - pista.clientWidth / 2 + tarjeta.clientWidth / 2, behavior: suave ? "smooth" : "auto" });
        const tabs = document.querySelector<HTMLElement>("#carta [role=tablist]") ?? panel;
        window.scrollTo({ top: tabs.getBoundingClientRect().top + scrollY - 90, behavior: suave ? "smooth" : "auto" });
        tarjeta.classList.remove("animate-resalte");
        void tarjeta.offsetWidth;
        tarjeta.classList.add("animate-resalte");
      }),
    );
  }, []);

  useEffect(() => {
    irAPlato();
    window.addEventListener("hashchange", irAPlato);
    return () => window.removeEventListener("hashchange", irAPlato);
  }, [irAPlato]);

  const tecladoTabs = (e: React.KeyboardEvent, i: number) => {
    const n = carta.length;
    const j = e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowLeft" ? (i - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (j < 0) return;
    e.preventDefault();
    setActiva(carta[j].id);
    document.getElementById(`tab-${carta[j].id}`)?.focus();
  };

  return (
    <section id="carta" aria-labelledby="titulo-carta" className="grano relative overflow-hidden bg-noche-900 py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full bg-rocoto/20 blur-[140px]" />
      <div className="contenedor relative">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="eyebrow text-maiz">{totalPlatos} preparaciones</p>
            <h2 id="titulo-carta" className="mt-3 text-5xl leading-none sm:text-7xl">
              Nuestra <em>carta</em>
            </h2>
            <p className="mt-4 max-w-xl text-lg text-crema-suave">Elige una categoría y desliza para recorrerla, o busca tu plato.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="relative w-full sm:w-80">
              <label htmlFor="buscar-plato" className="sr-only">
                Buscar en la carta
              </label>
              <IconoBuscar className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-crema-tenue" />
              <input
                id="buscar-plato"
                type="search"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar: ceviche, chaufa, lomo…"
                autoComplete="off"
                className="campo h-[52px] rounded-full pl-12 pr-12"
              />
              {busqueda && (
                <button
                  type="button"
                  onClick={() => setBusqueda("")}
                  aria-label="Borrar búsqueda"
                  className="absolute right-1.5 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-crema-suave hover:bg-white/10"
                >
                  <IconoCerrar className="h-5 w-5" />
                </button>
              )}
            </div>
            {negocio.cartaPdf && (
              <a href={negocio.cartaPdf} download className="btn-cristal">
                <IconoDescarga />
                Carta en PDF
              </a>
            )}
          </div>
        </div>
        {!negocio.cartaPdf && <Pendiente className="mt-6 max-w-xl">¿Existe la carta en PDF? Si la envían, se agrega un botón de descarga.</Pendiente>}

        {/* Pestañas de categorías */}
        <div
          role="tablist"
          aria-label="Categorías de la carta"
          className={`sin-barra -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-1 transition-opacity sm:-mx-8 sm:px-8 ${q ? "opacity-40" : ""}`}
        >
          {carta.map((c, i) => {
            const sel = c.id === activa && !q;
            return (
              <button
                key={c.id}
                id={`tab-${c.id}`}
                role="tab"
                type="button"
                aria-selected={sel}
                aria-controls={`panel-${c.id}`}
                tabIndex={c.id === activa ? 0 : -1}
                onClick={() => {
                  setBusqueda("");
                  setActiva(c.id);
                }}
                onKeyDown={(e) => tecladoTabs(e, i)}
                className={`inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-full px-5 text-sm font-semibold transition-all duration-300 ${
                  sel ? "bg-crema text-noche-950" : "border border-white/10 bg-white/[0.04] text-crema-suave hover:border-white/25 hover:text-crema"
                }`}
              >
                {c.titulo}
              </button>
            );
          })}
        </div>

        <div className="mt-8">
          {q && (
            <div>
              <p className="mb-4 text-sm text-crema-suave" aria-live="polite">
                {resultados.length === 0
                  ? `No encontramos “${busqueda}” en la carta.`
                  : resultados.length === 1
                    ? "1 plato encontrado"
                    : `${resultados.length} platos encontrados`}
              </p>
              {resultados.length > 0 ? (
                <Pista titulo="Resultados de búsqueda" filas={resultados.length > 3 ? 2 : 1}>
                  {resultados.map(({ p, c }) => (
                    <Tarjeta key={p.id} p={p} categoria={c.titulo} conId={false} />
                  ))}
                </Pista>
              ) : (
                <a href={whatsappPlato(busqueda)} target="_blank" rel="noopener" className="btn-cristal">
                  <IconoWhatsApp />
                  Consultar por WhatsApp
                </a>
              )}
            </div>
          )}

          {carta.map((c) => {
            const simple = esSimple(c);
            const filas = simple ? (c.items.length > 8 ? 3 : 2) : c.items.length > 3 ? 2 : 1;
            return (
              <div key={c.id} id={`panel-${c.id}`} role="tabpanel" aria-labelledby={`tab-${c.id}`} hidden={c.id !== activa || !!q}>
                <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-3xl sm:text-4xl">
                    {c.grupo && <span className="text-crema-tenue">{c.grupo} · </span>}
                    {c.titulo}
                  </h3>
                  <p className="text-sm text-crema-tenue">
                    {c.nota ? `${c.nota} · ` : ""}
                    {c.items.length} {c.items.length === 1 ? "opción" : "opciones"}
                  </p>
                </div>
                <Pista titulo={c.titulo} filas={filas} compacta={simple}>
                  {c.items.map((p) => (
                    <Tarjeta key={p.id} p={p} compacta={simple} />
                  ))}
                </Pista>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-crema-tenue sm:flex-row sm:items-center sm:justify-between">
          <p>{notaPrecios}</p>
          <a href={negocio.cartaEnLinea} target="_blank" rel="noopener" className="font-semibold text-crema-suave underline underline-offset-4 hover:text-crema">
            Ver la carta en línea
          </a>
        </div>
      </div>
    </section>
  );
}

/** Pista horizontal: se desliza con el dedo, la rueda/trackpad o las flechas, con encaje por tarjeta. */
function Pista({ titulo, filas, compacta = false, children }: { titulo: string; filas: number; compacta?: boolean; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [bordes, setBordes] = useState({ inicio: true, fin: false });

  const medir = useCallback(() => {
    const el = ref.current;
    if (!el || !el.clientWidth) return;
    setBordes({ inicio: el.scrollLeft < 8, fin: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, [medir]);

  const mover = (dir: 1 | -1) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  const columnas = compacta
    ? "auto-cols-[72%] sm:auto-cols-[40%] lg:auto-cols-[23.6%]"
    : "auto-cols-[86%] sm:auto-cols-[47%] lg:auto-cols-[31.9%]";
  // En móvil se usa una fila menos para no alargar la página.
  const filasClase = filas === 3 ? "grid-rows-2 sm:grid-rows-3" : filas === 2 ? "grid-rows-1 sm:grid-rows-2" : "grid-rows-1";

  return (
    <div className="relative">
      <div
        ref={ref}
        onScroll={medir}
        role="region"
        aria-label={`${titulo}: desliza hacia el lado para ver más`}
        tabIndex={0}
        className={`sin-barra -mx-5 grid snap-x snap-mandatory grid-flow-col gap-3 overflow-x-auto scroll-px-5 px-5 py-1 sm:-mx-8 sm:scroll-px-8 sm:gap-4 sm:px-8 ${columnas} ${filasClase}`}
      >
        {children}
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-5 top-0 h-[calc(100%-3.75rem)] w-14 bg-gradient-to-l from-noche-900 to-transparent transition-opacity duration-300 sm:-right-8"
        style={{ opacity: bordes.fin ? 0 : 1 }}
      />
      <div className="mt-4 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => mover(-1)}
          disabled={bordes.inicio}
          aria-label={`Ver anteriores: ${titulo}`}
          className="vidrio inline-flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-white/10 disabled:opacity-30"
        >
          <IconoFlecha dir="izq" />
        </button>
        <button
          type="button"
          onClick={() => mover(1)}
          disabled={bordes.fin}
          aria-label={`Ver más: ${titulo}`}
          className="vidrio inline-flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-white/10 disabled:opacity-30"
        >
          <IconoFlecha />
        </button>
      </div>
    </div>
  );
}

function Tarjeta({ p, categoria, compacta = false, conId = true }: { p: Plato; categoria?: string; compacta?: boolean; conId?: boolean }) {
  const precio = p.variantes ? null : textoPrecio(p);
  return (
    <article
      id={conId ? `plato-${p.id}` : undefined}
      className={`vidrio flex snap-start flex-col rounded-2xl transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.06] ${compacta ? "p-4" : "p-5 sm:p-6"}`}
    >
      {categoria && <p className="eyebrow mb-2 text-[0.65rem] text-crema-tenue">{categoria}</p>}
      <div className="flex items-start justify-between gap-3">
        <h4 className={compacta ? "text-[0.98rem] font-semibold leading-snug" : "font-titulo text-2xl leading-tight"}>{p.nombre}</h4>
        {precio && (
          <p
            className={`shrink-0 whitespace-nowrap pt-0.5 font-semibold tabular-nums ${
              p.precio === null ? "text-sm italic text-crema-tenue" : compacta ? "text-maiz" : "text-lg text-maiz"
            }`}
          >
            {precio}
          </p>
        )}
      </div>
      {p.descripcion && <p className="mt-2 text-[0.92rem] leading-relaxed text-crema-suave">{p.descripcion}</p>}
      {p.variantes && (
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[0.92rem]">
          {p.variantes.map((v) => (
            <li key={v.etiqueta} className="whitespace-nowrap">
              <span className="text-crema-tenue">{v.etiqueta}</span> <span className="font-semibold tabular-nums text-maiz">{formatoPrecio(v.precio)}</span>
            </li>
          ))}
        </ul>
      )}
      {!compacta && (
        <a
          href={whatsappPlato(p.nombre)}
          target="_blank"
          rel="noopener"
          aria-label={`Consultar por ${p.nombre} en WhatsApp`}
          className="mt-auto inline-flex min-h-[44px] items-center gap-2 self-start pt-3 text-sm font-semibold text-crema-tenue transition-colors hover:text-verde"
        >
          <IconoWhatsApp className="h-4 w-4" />
          Consultar
        </a>
      )}
    </article>
  );
}
