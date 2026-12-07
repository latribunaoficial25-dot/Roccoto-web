import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType } from "embla-carousel";
import { destacados, mapa, textos, type Destacado } from "../content/sitio";
import { tx, useCarta, useIdioma } from "../i18n";
import { anclaPlato, BORRADOR, buscarPlato, nombreParaPedir, textoPrecio, whatsapp } from "../lib/util";
import { existeFoto, Foto } from "./Foto";
import { IconoCarta, IconoFlecha, IconoMapa, IconoWhatsApp } from "./Iconos";

/** Solo se muestran fotos confirmadas en la versión pública. */
const fotoVisible = (d: Destacado) =>
  d.foto && existeFoto(d.foto.clave) && (d.foto.confirmada || BORRADOR) ? d.foto : null;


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

const limitar = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

export function Hero() {
  const { idioma, t } = useIdioma();
  const { carta } = useCarta();
  const slides = destacados
    .map((d) => ({ d, r: buscarPlato(carta, d.platoId) }))
    .filter((s): s is { d: Destacado; r: NonNullable<ReturnType<typeof buscarPlato>> } => !!s.r);
  const faltantes = destacados.filter((d) => !buscarPlato(carta, d.platoId)).map((d) => d.platoId);
  const reducido = useMovimientoReducido();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center", skipSnaps: false, duration: reducido ? 1 : 34 });
  const [actual, setActual] = useState(0);
  const [anuncio, setAnuncio] = useState("");
  const interactuado = useRef(false);
  const capas = useRef<(HTMLDivElement | null)[]>([]);
  const platos = useRef<(HTMLDivElement | null)[]>([]);

  /**
   * Efecto 3D tipo "coverflow": cada plato gira sobre su eje vertical, se aleja en profundidad
   * y rota sobre sí mismo según su distancia al centro. Solo usa transform y opacity.
   */
  const tween = useCallback(
    (api: EmblaCarouselType) => {
      const motor = api.internalEngine();
      const progreso = api.scrollProgress();
      const snaps = api.scrollSnapList();
      const total = snaps.length;
      snaps.forEach((snap, iSnap) => {
        motor.slideRegistry[iSnap].forEach((i) => {
          let diff = snap - progreso;
          if (motor.options.loop) {
            motor.slideLooper.loopPoints.forEach((lp) => {
              const t = lp.target();
              if (i === lp.index && t !== 0) diff = Math.sign(t) === -1 ? snap - (1 + progreso) : snap + (1 - progreso);
            });
          }
          const d = diff * total; // distancia en "platos" (con signo)
          const a = Math.min(Math.abs(d), 2.2);
          const capa = capas.current[i];
          const plato = platos.current[i];
          if (!capa || !plato) return;
          if (reducido) {
            capa.style.transform = `scale(${1 - 0.18 * Math.min(a, 1)})`;
            capa.style.opacity = String(1 - 0.5 * Math.min(a, 1));
            plato.style.transform = "";
            return;
          }
          const giro = limitar(d, -1.6, 1.6) * -42;
          capa.style.transform = `translate3d(${limitar(d, -2, 2) * -9}%,0,${-a * 260}px) rotateY(${giro}deg)`;
          capa.style.opacity = String(limitar(1 - a * 0.42, 0, 1));
          plato.style.transform = `rotate(${d * -32}deg)`;
        });
      });
    },
    [reducido],
  );

  useEffect(() => {
    if (!emblaApi) return;
    const alSeleccionar = () => {
      const i = emblaApi.selectedScrollSnap();
      setActual(i);
      if (interactuado.current) setAnuncio(t.hero.anuncio(i + 1, slides.length, slides[i].r.plato.nombre));
    };
    const marcar = () => (interactuado.current = true);
    alSeleccionar();
    tween(emblaApi);
    emblaApi.on("select", alSeleccionar).on("scroll", tween).on("reInit", tween).on("slideFocus", tween).on("pointerDown", marcar);
    return () => {
      emblaApi.off("select", alSeleccionar).off("scroll", tween).off("reInit", tween).off("slideFocus", tween).off("pointerDown", marcar);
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

  const s = slides[actual] ?? slides[0];
  const acento = s.d.acento;
  const precio = textoPrecio(s.r.plato, t.carta.consultarPrecio);

  return (
    <section
      id="inicio"
      aria-labelledby="titulo-inicio"
      className="grano relative isolate overflow-hidden bg-noche-950"
      style={{ ["--acento" as string]: acento }}
    >
      {/* Resplandor del plato activo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute left-1/2 top-[54%] h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[120px] transition-colors duration-1000 sm:h-[46rem] sm:w-[46rem]"
          style={{ backgroundColor: acento }}
        />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-noche-950 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-noche-950 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#0A0807_85%)]" />
      </div>

      <div className="contenedor pt-7 sm:pt-12">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-14">
          <div>
            <p className="eyebrow text-crema-suave">
              {t.hero.eyebrowCocina} <span className="text-[color:var(--acento)] transition-colors duration-700">·</span> Copiapó
            </p>
            <h1 id="titulo-inicio" className="mt-3 text-[2.6rem] leading-[0.95] sm:text-7xl lg:text-[5rem]">
              {tx(textos.heroTitulo, idioma)} <em className="text-maiz">{tx(textos.heroTituloDestacado, idioma)}</em>
            </h1>
          </div>
          <AccionesHero className="hidden lg:block lg:pb-3" />
        </div>
      </div>

      <div role="region" aria-roledescription={t.hero.carrusel} aria-labelledby="titulo-carrusel" onKeyDown={tecla} className="relative sm:mt-2">
        <h2 id="titulo-carrusel" className="contenedor eyebrow mt-8 flex items-center justify-center gap-3 font-texto text-crema-suave sm:mt-10">
          <span aria-hidden="true" className="h-px w-8 bg-white/20" />
          {tx(textos.carruselTitulo, idioma)}
          <span aria-hidden="true" className="h-px w-8 bg-white/20" />
        </h2>

        {/* Nombre gigante del plato, de fondo */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[38%] -z-10 -translate-y-1/2 overflow-hidden">
          <p
            key={s.r.plato.id}
            className="animate-fantasma whitespace-nowrap text-center font-titulo text-[22vw] italic leading-none text-transparent opacity-60 [-webkit-text-stroke:1px_rgba(244,236,223,.14)] lg:text-[13vw]"
          >
            {s.r.plato.nombre}
          </p>
        </div>

        {BORRADOR && faltantes.length > 0 && (
          <div className="contenedor">
            <p className="pendiente">Estos platoId no existen en la carta: {faltantes.join(", ")}</p>
          </div>
        )}

        <div ref={emblaRef} className="cursor-grab overflow-hidden [perspective:1400px] active:cursor-grabbing">
          <div className="flex touch-pan-y py-4 sm:py-6 [transform-style:preserve-3d]">
            {slides.map(({ d, r }, i) => {
              const foto = fotoVisible(d);
              return (
                <div
                  key={d.platoId}
                  role="group"
                  aria-roledescription={t.hero.diapositiva}
                  aria-label={`${t.hero.deTotal(i + 1, slides.length)}: ${r.plato.nombre}`}
                  aria-current={i === actual ? "true" : undefined}
                  className="min-w-0 shrink-0 grow-0 basis-[60%] sm:basis-[42%] lg:basis-[27%] xl:basis-[25%]"
                  onClick={() => i !== actual && ir(i)}
                >
                  <div
                    ref={(el) => (capas.current[i] = el)}
                    className="relative mx-auto aspect-square w-full will-change-transform [transform-style:preserve-3d]"
                  >
                    {/* Sombra proyectada */}
                    <div
                      aria-hidden="true"
                      className="absolute bottom-[4%] left-1/2 h-[12%] w-[70%] -translate-x-1/2 rounded-[50%] bg-black/70 blur-2xl"
                    />
                    <div ref={(el) => (platos.current[i] = el)} className="relative h-full w-full will-change-transform">
                      {foto ? (
                        <Foto
                          clave={foto.clave}
                          alt={tx(foto.alt, idioma)}
                          sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 27vw, (min-width: 640px) 42vw, 60vw"
                          prioridad={i === 0}
                          className="h-full w-full select-none object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,.55)] [-webkit-user-drag:none]"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center rounded-full border border-dashed border-white/20 text-center font-titulo text-2xl italic text-crema-suave">
                          {BORRADOR ? "Foto pendiente" : r.plato.nombre}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Ficha del plato activo */}
        <div className="contenedor relative">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <div key={s.r.plato.id} className="animate-entrar flex flex-col items-center">
              <p className="eyebrow text-[color:var(--acento)]">
                {s.r.categoria.grupo ? `${s.r.categoria.grupo} · ` : ""}
                {s.r.categoria.titulo}
              </p>
              <h3 className="mt-2 text-4xl leading-tight sm:text-6xl">{s.r.plato.nombre}</h3>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-crema-suave sm:text-lg">{tx(s.d.descripcion, idioma)}</p>
              {precio && <p className="mt-3 font-titulo text-3xl text-maiz">{precio}</p>}
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a href={`#${anclaPlato(s.r.plato.id)}`} className="btn-maiz">
                {t.hero.verEnCarta}
              </a>
              <a href={whatsapp(t.wa.plato(nombreParaPedir(s.r.plato)))} target="_blank" rel="noopener" className="btn-cristal">
                <IconoWhatsApp />
                {t.hero.consultarWhatsapp}
              </a>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <button
                type="button"
                onClick={anterior}
                aria-label={t.hero.anterior}
                className="vidrio inline-flex h-12 w-12 items-center justify-center rounded-full text-crema transition hover:border-white/30 hover:bg-white/10"
              >
                <IconoFlecha dir="izq" />
              </button>
              <div className="flex items-center" role="group" aria-label={t.hero.elegir}>
                {slides.map(({ r }, i) => (
                  <button
                    key={r.plato.id}
                    type="button"
                    onClick={() => ir(i)}
                    aria-label={t.hero.irA(i + 1, r.plato.nombre)}
                    aria-current={i === actual ? "true" : undefined}
                    className="group inline-flex h-11 w-7 items-center justify-center"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-500 ${
                        i === actual ? "w-6 bg-[color:var(--acento)]" : "w-1.5 bg-white/30 group-hover:bg-white/60"
                      }`}
                    />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={siguiente}
                aria-label={t.hero.siguiente}
                className="vidrio inline-flex h-12 w-12 items-center justify-center rounded-full text-crema transition hover:border-white/30 hover:bg-white/10"
              >
                <IconoFlecha />
              </button>
            </div>
          </div>
          <p className="sr-only" aria-live="polite" aria-atomic="true">
            {anuncio}
          </p>
        </div>
      </div>

      <div className="contenedor pb-14 pt-10 lg:hidden">
        <AccionesHero />
      </div>
      <div className="hidden pb-20 lg:block" />
    </section>
  );
}

function AccionesHero({ className = "" }: { className?: string }) {
  const { idioma, t } = useIdioma();
  return (
    <div className={className}>
      <p className="max-w-md text-lg leading-relaxed text-crema-suave">{tx(textos.heroBajada, idioma)}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a href="#carta" className="btn-maiz">
          <IconoCarta />
          {t.hero.explorar}
        </a>
        <a href={mapa.comoLlegarUrl} target="_blank" rel="noopener" className="btn-cristal">
          <IconoMapa />
          {t.hero.comoLlegar}
        </a>
      </div>
    </div>
  );
}
