import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType } from "embla-carousel";
import { destacados, mapa, textos, type Destacado } from "../content/sitio";
import { anclaPlato, BORRADOR, buscarPlato, textoPrecio, whatsappPlato } from "../lib/util";
import { existeFoto, Foto } from "./Foto";
import { IconoCarta, IconoFlecha, IconoMapa, IconoWhatsApp } from "./Iconos";

/** Solo se muestran fotos confirmadas en la versión pública. */
const fotoVisible = (d: Destacado) =>
  d.foto && existeFoto(d.foto.clave) && (d.foto.confirmada || BORRADOR) ? d.foto : null;

// Platos del carrusel que existen en la carta (si un id no coincide, se omite y se avisa en borrador).
const slides = destacados
  .map((d) => ({ d, r: buscarPlato(d.platoId) }))
  .filter((s): s is { d: Destacado; r: NonNullable<ReturnType<typeof buscarPlato>> } => !!s.r);
const faltantes = destacados.filter((d) => !buscarPlato(d.platoId)).map((d) => d.platoId);

function useMovimientoReducido() {
  const [reducido, setReducido] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducido(mq.matches);
    const f = () => setReducido(mq.matches);
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);
  return reducido;
}

export function Hero() {
  const reducido = useMovimientoReducido();
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    skipSnaps: false,
    duration: reducido ? 1 : 28,
  });
  const [actual, setActual] = useState(0);
  const [anuncio, setAnuncio] = useState("");
  const interactuado = useRef(false);
  const capas = useRef<(HTMLDivElement | null)[]>([]);

  // Profundidad sutil: los platos laterales se ven levemente más pequeños y tenues.
  const tween = useCallback(
    (api: EmblaCarouselType) => {
      const snaps = api.scrollSnapList();
      const progreso = api.scrollProgress();
      const tramos = Math.max(1, snaps.length - 1);
      snaps.forEach((snap, i) => {
        const el = capas.current[i];
        if (!el) return;
        if (reducido) {
          el.style.transform = "";
          el.style.opacity = "";
          return;
        }
        const d = Math.min(1, Math.abs(snap - progreso) * tramos);
        el.style.transform = `scale(${1 - 0.06 * d})`;
        el.style.opacity = String(1 - 0.38 * d);
      });
    },
    [reducido],
  );

  useEffect(() => {
    if (!emblaApi) return;
    const alSeleccionar = () => {
      const i = emblaApi.selectedScrollSnap();
      setActual(i);
      if (interactuado.current) {
        const s = slides[i];
        setAnuncio(`Plato ${i + 1} de ${slides.length}: ${s.r.plato.nombre}`);
      }
    };
    const marcar = () => (interactuado.current = true);
    alSeleccionar();
    tween(emblaApi);
    emblaApi.on("select", alSeleccionar).on("scroll", tween).on("reInit", tween).on("pointerDown", marcar);
    return () => {
      emblaApi.off("select", alSeleccionar).off("scroll", tween).off("reInit", tween).off("pointerDown", marcar);
    };
  }, [emblaApi, tween]);

  const ir = (i: number) => {
    interactuado.current = true;
    emblaApi?.scrollTo(i);
  };
  const anterior = () => {
    interactuado.current = true;
    emblaApi?.scrollPrev();
  };
  const siguiente = () => {
    interactuado.current = true;
    emblaApi?.scrollNext();
  };

  const tecla = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      anterior();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      siguiente();
    }
  };

  const activo = slides[actual]?.d ?? destacados[0];

  return (
    <section
      id="inicio"
      aria-labelledby="titulo-inicio"
      className="relative isolate overflow-hidden text-white transition-colors duration-700 ease-out"
      style={{ backgroundColor: activo.fondo, ["--acento" as string]: activo.acento }}
    >
      <div className="trama pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full opacity-30 blur-3xl transition-colors duration-700"
        style={{ backgroundColor: activo.acento }}
        aria-hidden="true"
      />

      <div className="contenedor pt-7 sm:pt-14 lg:pb-6 lg:pt-16">
        <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-12">
          <div>
            <p className="eyebrow text-[color:var(--acento)] transition-colors duration-700">
              Cocina peruana · Copiapó
            </p>
            <h1
              id="titulo-inicio"
              className="mt-2 text-[2.15rem] font-semibold sm:mt-3 leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.6rem]"
            >
              {textos.heroTitulo}
            </h1>
          </div>
          <AccionesHero className="hidden lg:block lg:pb-2" />
        </div>
      </div>

      <div
        role="region"
        aria-roledescription="carrusel"
        aria-labelledby="titulo-carrusel"
        onKeyDown={tecla}
        className="pb-10 pt-5 lg:pb-14 lg:pt-6"
      >
        <div className="contenedor flex items-end justify-between gap-4">
          <h2 id="titulo-carrusel" className="text-xl font-medium italic sm:text-3xl">
            {textos.carruselTitulo}
          </h2>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={anterior}
              disabled={actual === 0}
              aria-label="Plato anterior"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/30 transition hover:bg-white/10 disabled:opacity-35"
            >
              <IconoFlecha dir="izq" />
            </button>
            <button
              type="button"
              onClick={siguiente}
              disabled={actual === slides.length - 1}
              aria-label="Plato siguiente"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/30 transition hover:bg-white/10 disabled:opacity-35"
            >
              <IconoFlecha />
            </button>
          </div>
        </div>

        {BORRADOR && faltantes.length > 0 && (
          <div className="contenedor mt-4">
            <p className="pendiente">Estos platoId no existen en la carta: {faltantes.join(", ")}</p>
          </div>
        )}

        <div className="contenedor mt-5">
          <div ref={emblaRef} className="cursor-grab overflow-visible active:cursor-grabbing">
            <div className="-ml-4 flex touch-pan-y [backface-visibility:hidden]">
              {slides.map(({ d, r }, i) => {
                const foto = fotoVisible(d);
                const p = textoPrecio(r.plato);
                return (
                  <div
                    key={d.platoId}
                    role="group"
                    aria-roledescription="diapositiva"
                    aria-label={`${i + 1} de ${slides.length}: ${r.plato.nombre}`}
                    className="min-w-0 shrink-0 grow-0 basis-[88%] pl-4 sm:basis-[80%] lg:basis-[74%]"
                    onFocusCapture={() => i !== actual && ir(i)}
                  >
                    <div
                      ref={(el) => (capas.current[i] = el)}
                      className="flex h-full origin-center flex-col overflow-hidden rounded-[1.75rem] bg-black/25 ring-1 ring-white/10 will-change-transform md:grid md:grid-cols-[1.05fr_1fr]"
                    >
                      <div className={`relative ${foto ? "aspect-square" : "aspect-[16/9]"} md:aspect-auto md:min-h-[26rem]`}>
                        {foto ? (
                          <>
                            <Foto
                              clave={foto.clave}
                              alt={foto.alt}
                              sizes="(min-width: 1024px) 40vw, (min-width: 640px) 80vw, 88vw"
                              prioridad={i === 0}
                              className="absolute inset-0 h-full w-full select-none object-cover"
                            />
                            {BORRADOR && !foto.confirmada && (
                              <span className="absolute left-3 top-3 rounded-full bg-maiz px-3 py-1 text-xs font-bold text-tinta">
                                Foto de la carta actual · confirmar
                              </span>
                            )}
                          </>
                        ) : (
                          <PanelSinFoto nombre={r.plato.nombre} acento={d.acento} />
                        )}
                      </div>
                      <div className="flex flex-1 flex-col p-5 sm:p-7 lg:p-9">
                        <p className="eyebrow text-white/60">
                          {r.categoria.grupo ? `${r.categoria.grupo} · ` : ""}
                          {r.categoria.titulo}
                        </p>
                        <h3 className="mt-2 text-[1.85rem] font-semibold leading-tight sm:text-4xl">
                          {r.plato.nombre}
                        </h3>
                        <p className="mt-3 text-base leading-relaxed text-white/80 sm:text-lg">{d.descripcion}</p>
                        {p && (
                          <p className="mt-4 font-titulo text-2xl font-semibold" style={{ color: d.acento }}>
                            {p}
                          </p>
                        )}
                        <div className="mt-auto flex flex-wrap gap-3 pt-6">
                          <a href={`#${anclaPlato(r.plato.id)}`} className="btn-maiz">
                            Ver en la carta
                          </a>
                          <a
                            href={whatsappPlato(r.plato.nombre)}
                            target="_blank"
                            rel="noopener"
                            className="btn-borde-claro"
                          >
                            <IconoWhatsApp />
                            Consultar por WhatsApp
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="contenedor mt-5 flex items-center gap-1" role="group" aria-label="Elegir plato">
          {slides.map(({ r }, i) => (
            <button
              key={r.plato.id}
              type="button"
              onClick={() => ir(i)}
              aria-label={`Ir al plato ${i + 1}: ${r.plato.nombre}`}
              aria-current={i === actual ? "true" : undefined}
              className="group inline-flex h-11 min-w-[2.75rem] items-center justify-center"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  i === actual ? "w-9 bg-[color:var(--acento)]" : "w-4 bg-white/35 group-hover:bg-white/60"
                }`}
              />
            </button>
          ))}
          <span className="ml-3 font-titulo text-sm tabular-nums text-white/60" aria-hidden="true">
            {String(actual + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
        </div>
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {anuncio}
        </p>
      </div>
      <div className="contenedor -mt-4 pb-10 lg:hidden">
        <AccionesHero />
      </div>
      <div className="greca opacity-50" aria-hidden="true" />
    </section>
  );
}

function AccionesHero({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <p className="max-w-md text-lg leading-relaxed text-white/85">{textos.heroBajada}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a href="#carta" className="btn-maiz">
          <IconoCarta />
          Explorar la carta
        </a>
        <a href={mapa.comoLlegarUrl} target="_blank" rel="noopener" className="btn-borde-claro">
          <IconoMapa />
          Cómo llegar
        </a>
      </div>
    </div>
  );
}

/** Espacio para la foto del plato mientras no haya una confirmada. */
function PanelSinFoto({ nombre, acento }: { nombre: string; acento: string }) {
  return (
    <div className="trama absolute inset-0 flex items-center justify-center bg-black/20">
      <div
        className="flex aspect-square h-[82%] max-h-[18rem] items-center justify-center rounded-full border-2 p-[6%] text-center"
        style={{ borderColor: acento }}
        aria-hidden="true"
      >
        <div className="flex aspect-square h-full items-center justify-center rounded-full border border-dashed border-white/25 p-4">
          <span className="font-titulo text-base italic leading-snug text-white/80 sm:text-2xl">{nombre}</span>
        </div>
      </div>
      {BORRADOR && (
        <span className="absolute left-3 top-3 rounded-full bg-maiz px-3 py-1 text-xs font-bold text-tinta">
          Foto pendiente (proporción 1:1, mín. 1200 px)
        </span>
      )}
    </div>
  );
}
