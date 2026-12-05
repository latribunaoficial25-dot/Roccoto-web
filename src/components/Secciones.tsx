import { useState } from "react";
import { fotosHistoria, galeria, google, horario, mapa, negocio, textos, type Foto as TFoto } from "../content/sitio";
import { BORRADOR, whatsapp } from "../lib/util";
import { existeFoto, Foto } from "./Foto";
import { enlacesNav, Logo } from "./Encabezado";
import {
  IconoCarta,
  IconoCorreo,
  IconoEstrella,
  IconoInstagram,
  IconoMapa,
  IconoReloj,
  IconoWhatsApp,
} from "./Iconos";
import { Pendiente } from "./Pendiente";

const visibles = (fotos: TFoto[]) => fotos.filter((f) => existeFoto(f.clave) && (f.confirmada || BORRADOR));
const direccionCompleta = `${negocio.direccion.calle}, ${negocio.direccion.ciudad}`;

/* ───────────────────────── Historia ───────────────────────── */
export function Historia() {
  const fotos = visibles(fotosHistoria);
  return (
    <section id="historia" aria-labelledby="titulo-historia" className="relative overflow-hidden bg-tinta text-white">
      <div className="trama absolute inset-0" aria-hidden="true" />
      <div className="contenedor relative grid gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
        <div>
          <p className="eyebrow text-maiz">Nuestra historia</p>
          <h2 id="titulo-historia" className="mt-3 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            De Ají Rocoto a <span className="italic text-rocoto-claro">Roccoto</span>
          </h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-white/80">
            {textos.historia.map((t) => (
              <p key={t.slice(0, 24)}>{t}</p>
            ))}
          </div>
          <Pendiente className="mt-6">
            Historia ampliada: origen, fecha de apertura, cambio de nombre, quiénes cocinan. Solo se publica lo que el restaurante confirme.
          </Pendiente>
          <a href="#carta" className="btn-maiz mt-8">
            Conoce nuestra carta
          </a>
        </div>

        {fotos.length > 0 ? (
          <div className="grid grid-cols-2 gap-4">
            {fotos.slice(0, 3).map((f, i) => (
              <div key={f.clave} className={`overflow-hidden rounded-3xl ${i === 0 ? "col-span-2 aspect-[16/10]" : "aspect-square"}`}>
                <Foto clave={f.clave} alt={f.alt} sizes="(min-width: 1024px) 40vw, 90vw" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        ) : BORRADOR ? (
          <div className="grid grid-cols-2 gap-4">
            {["Fachada o salón (16:10)", "Cocina o equipo (1:1)", "Detalle de mesa (1:1)"].map((t, i) => (
              <div
                key={t}
                className={`flex items-center justify-center rounded-3xl border-2 border-dashed border-maiz/60 bg-white/5 p-4 text-center text-sm text-maiz ${i === 0 ? "col-span-2 aspect-[16/10]" : "aspect-square"}`}
              >
                Foto pendiente: {t}
              </div>
            ))}
          </div>
        ) : (
          <div className="flex justify-center lg:justify-end" aria-hidden="true">
            <div className="rounded-full p-3 ring-1 ring-oro/40">
              <img src={`${import.meta.env.BASE_URL}img/logo-320.webp`} width={320} height={320} alt="" loading="lazy" className="h-64 w-64 rounded-full sm:h-80 sm:w-80" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ───────────────────────── Opiniones ───────────────────────── */
export function Opiniones() {
  const { fichaUrl, resenaUrl, resenasAprobadas } = google;
  return (
    <section id="opiniones" aria-labelledby="titulo-opiniones" className="sobre-claro bg-crema-2">
      <div className="contenedor py-20 sm:py-24">
        <div className="max-w-2xl">
          <p className="eyebrow text-rocoto">Opiniones</p>
          <h2 id="titulo-opiniones" className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Lo que dicen en Google
          </h2>
          <p className="mt-4 text-lg text-tinta-suave">
            Las opiniones de quienes nos visitan están publicadas en nuestra ficha de Google. Si ya viniste, nos ayuda mucho que dejes la tuya.
          </p>
        </div>

        {resenasAprobadas.length > 0 && (
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {resenasAprobadas.map((r) => (
              <li key={r.autor + r.texto.slice(0, 10)} className="flex flex-col rounded-3xl bg-white p-7 ring-1 ring-tinta/10">
                <blockquote className="flex-1 text-lg leading-relaxed">“{r.texto}”</blockquote>
                <p className="mt-5 text-sm text-tinta-suave">
                  <span className="font-semibold text-tinta">{r.autor}</span>
                  {r.fecha ? ` · ${r.fecha}` : ""} · Reseña publicada en Google
                </p>
              </li>
            ))}
          </ul>
        )}

        {BORRADOR && (
          <Pendiente className="mt-8 max-w-2xl">
            Falta el enlace exacto de la ficha de Roccoto en Google Maps (Manuel Rodríguez 781). Con él se activan “Ver opiniones en Google” y
            “Dejar una reseña”. No se muestran reseñas, estrellas ni puntajes hasta contar con reseñas reales aprobadas. Esta sección no aparece en
            la versión pública mientras falten los enlaces.
          </Pendiente>
        )}

        {(fichaUrl || resenaUrl) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {fichaUrl && (
              <a href={fichaUrl} target="_blank" rel="noopener" className="btn-rocoto">
                Ver opiniones en Google
              </a>
            )}
            {resenaUrl && (
              <a href={resenaUrl} target="_blank" rel="noopener" className="btn-borde-oscuro">
                <IconoEstrella />
                Dejar una reseña
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

/* ───────────────────────── Instagram / galería ───────────────────────── */
export function Galeria() {
  const fotos = visibles(galeria);
  return (
    <section aria-labelledby="titulo-galeria" className="sobre-claro bg-crema">
      <div className="contenedor py-20 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-rocoto">Instagram</p>
            <h2 id="titulo-galeria" className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
              Pasa por nuestra mesa
            </h2>
            <p className="mt-3 text-lg text-tinta-suave">Platos, novedades y el día a día en @{negocio.instagram.usuario}.</p>
          </div>
          <a href={negocio.instagram.url} target="_blank" rel="noopener" className="btn-rocoto">
            <IconoInstagram />
            Seguir en Instagram
          </a>
        </div>
        {fotos.length > 0 && (
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
            {fotos.map((f) => (
              <li key={f.clave} className="relative aspect-square overflow-hidden rounded-2xl bg-crema-2">
                <Foto clave={f.clave} alt={f.alt} sizes="(min-width: 768px) 33vw, 50vw" className="h-full w-full object-cover" />
                {BORRADOR && !f.confirmada && (
                  <span className="absolute left-2 top-2 rounded-full bg-maiz px-2 py-0.5 text-[0.7rem] font-bold">Confirmar</span>
                )}
              </li>
            ))}
          </ul>
        )}
        <Pendiente className="mt-6 max-w-2xl">
          Galería armada con fotos de la carta en línea (baja resolución, 455 px). Confirmar que son propias o enviar fotos del Instagram /
          del local. No es un feed en vivo; se actualiza editando src/content/sitio.ts.
        </Pendiente>
      </div>
    </section>
  );
}

/* ───────────────────────── Visítanos ───────────────────────── */
export function Visitanos() {
  const [mapaCargado, setMapaCargado] = useState(false);
  return (
    <section id="visitanos" aria-labelledby="titulo-visitanos" className="relative overflow-hidden bg-rocoto text-white">
      <div className="trama absolute inset-0" aria-hidden="true" />
      <div className="contenedor relative grid gap-10 py-20 sm:py-24 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="eyebrow text-maiz">Visítanos</p>
          <h2 id="titulo-visitanos" className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Te esperamos en Copiapó
          </h2>
          <address className="mt-8 space-y-5 not-italic">
            <p className="flex gap-3 text-lg">
              <IconoMapa className="mt-1 h-5 w-5 shrink-0 text-maiz" />
              <span>
                {negocio.direccion.calle}
                <br />
                {negocio.direccion.ciudad}, {negocio.direccion.region}
              </span>
            </p>
            <div className="flex gap-3 text-lg">
              <IconoReloj className="mt-1 h-5 w-5 shrink-0 text-maiz" />
              {horario ? (
                <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">
                  {horario.map((h) => (
                    <div key={h.dias} className="contents">
                      <dt className="text-white/80">{h.dias}</dt>
                      <dd className="font-semibold">{h.horas}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p>
                  Consulta nuestro horario por{" "}
                  <a href={whatsapp("Hola, Roccoto. ¿Cuál es su horario de atención?")} target="_blank" rel="noopener" className="font-semibold underline underline-offset-4">
                    WhatsApp
                  </a>
                  .
                </p>
              )}
            </div>
            <p className="flex gap-3 text-lg">
              <IconoWhatsApp className="mt-1 h-5 w-5 shrink-0 text-maiz" />
              <a href={whatsapp()} target="_blank" rel="noopener" className="underline-offset-4 hover:underline">
                {negocio.whatsapp.visible}
              </a>
            </p>
            <p className="flex gap-3 text-lg">
              <IconoInstagram className="mt-1 h-5 w-5 shrink-0 text-maiz" />
              <a href={negocio.instagram.url} target="_blank" rel="noopener" className="underline-offset-4 hover:underline">
                @{negocio.instagram.usuario}
              </a>
            </p>
            <p className="flex gap-3 text-lg">
              <IconoCorreo className="mt-1 h-5 w-5 shrink-0 text-maiz" />
              <a href={`mailto:${negocio.email}`} className="break-all underline-offset-4 hover:underline">
                {negocio.email}
              </a>
            </p>
          </address>
          <Pendiente className="mt-6">Horario de atención (días y horas). Tampoco se indican delivery ni condiciones de reserva hasta confirmarlos.</Pendiente>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={mapa.comoLlegarUrl} target="_blank" rel="noopener" className="btn-maiz">
              <IconoMapa />
              Cómo llegar
            </a>
            <a href={whatsapp()} target="_blank" rel="noopener" className="btn-borde-claro">
              <IconoWhatsApp />
              Escríbenos
            </a>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-tinta ring-1 ring-white/15 lg:aspect-auto lg:min-h-[28rem]">
          {mapaCargado ? (
            <iframe
              title={`Mapa: ${direccionCompleta}`}
              src={mapa.embedUrl}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="trama absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
              <IconoMapa className="h-10 w-10 text-maiz" />
              <p className="font-titulo text-2xl">{direccionCompleta}</p>
              <button type="button" onClick={() => setMapaCargado(true)} className="btn-borde-claro">
                Ver mapa aquí
              </button>
              <p className="max-w-xs text-xs text-white/60">El mapa se carga desde Google Maps al presionar el botón.</p>
            </div>
          )}
        </div>
        {BORRADOR && (
          <Pendiente className="lg:col-span-2">
            El mapa busca por dirección. Verificar que el marcador caiga en Manuel Rodríguez 781; con el enlace de la ficha de Google se puede fijar
            exactamente.
          </Pendiente>
        )}
      </div>
    </section>
  );
}

/* ───────────────────────── Pie ───────────────────────── */
export function Pie() {
  return (
    <footer className="bg-tinta pb-28 text-white/75 lg:pb-0">
      <div className="greca opacity-40" aria-hidden="true" />
      <div className="contenedor grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Logo tam={56} />
            <span className="font-titulo text-3xl font-semibold text-white">Roccoto</span>
          </div>
          <p className="mt-4 max-w-xs">Restaurante de cocina peruana en Copiapó. Antes conocido como {negocio.nombreAnterior}.</p>
        </div>
        <nav aria-label="Pie de página">
          <p className="eyebrow text-maiz">Secciones</p>
          <ul className="mt-4 space-y-1">
            {enlacesNav.map((e) => (
              <li key={e.href}>
                <a href={e.href} className="inline-block py-1.5 hover:text-white">
                  {e.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="eyebrow text-maiz">Contacto</p>
          <ul className="mt-4 space-y-1">
            <li className="py-1.5">{direccionCompleta}</li>
            <li>
              <a href={whatsapp()} target="_blank" rel="noopener" className="inline-block py-1.5 hover:text-white">
                WhatsApp {negocio.whatsapp.visible}
              </a>
            </li>
            <li>
              <a href={negocio.instagram.url} target="_blank" rel="noopener" className="inline-block py-1.5 hover:text-white">
                Instagram @{negocio.instagram.usuario}
              </a>
            </li>
            <li>
              <a href={`mailto:${negocio.email}`} className="inline-block break-all py-1.5 hover:text-white">
                {negocio.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="contenedor py-6 text-sm text-white/55">
          © {new Date().getFullYear()} {negocio.razonSocial}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}

/* ───────────────────────── Barra inferior móvil ───────────────────────── */
export function BarraMovil() {
  const clase = "flex min-h-[56px] flex-1 flex-col items-center justify-center gap-0.5 text-[0.78rem] font-semibold";
  return (
    <nav aria-label="Accesos rápidos" className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-tinta/95 pb-[env(safe-area-inset-bottom)] text-white backdrop-blur lg:hidden">
      <div className="flex">
        <a href="#carta" className={clase}>
          <IconoCarta />
          Carta
        </a>
        <a href={mapa.comoLlegarUrl} target="_blank" rel="noopener" className={clase}>
          <IconoMapa />
          Cómo llegar
        </a>
        <a href={whatsapp()} target="_blank" rel="noopener" className={`${clase} bg-maiz text-tinta`}>
          <IconoWhatsApp />
          WhatsApp
        </a>
      </div>
    </nav>
  );
}
