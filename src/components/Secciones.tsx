import { useState, type FormEvent } from "react";
import { fotosHistoria, galeria, google, horario, mapa, negocio, reservas, textos, type Foto as TFoto } from "../content/sitio";
import { BORRADOR, whatsapp } from "../lib/util";
import { existeFoto, Foto } from "./Foto";
import { enlacesNav, Logo } from "./Encabezado";
import { IconoCarta, IconoCorreo, IconoEstrella, IconoInstagram, IconoMapa, IconoReloj, IconoWhatsApp } from "./Iconos";
import { Pendiente } from "./Pendiente";

const visibles = (fotos: TFoto[]) => fotos.filter((f) => existeFoto(f.clave) && (f.confirmada || BORRADOR));
const direccionCompleta = `${negocio.direccion.calle}, ${negocio.direccion.ciudad}`;

function Titular({ eyebrow, titulo, id, children }: { eyebrow: string; titulo: React.ReactNode; id: string; children?: React.ReactNode }) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow text-maiz">{eyebrow}</p>
      <h2 id={id} className="mt-3 text-5xl leading-[0.95] sm:text-6xl">
        {titulo}
      </h2>
      {children && <div className="mt-5 space-y-4 text-lg leading-relaxed text-crema-suave">{children}</div>}
    </div>
  );
}

/* ───────────────────────── Historia ───────────────────────── */
export function Historia() {
  const fotos = visibles(fotosHistoria);
  return (
    <section id="historia" aria-labelledby="titulo-historia" className="grano relative overflow-hidden bg-noche-950 py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-10 h-[28rem] w-[28rem] rounded-full bg-maiz/10 blur-[130px]" />
      <div className="contenedor relative grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-20">
        <div>
          <Titular eyebrow="Nuestra historia" id="titulo-historia" titulo={<>De Ají Rocoto a <em className="text-rocoto-claro">Roccoto</em></>}>
            {textos.historia.map((t) => (
              <p key={t.slice(0, 24)}>{t}</p>
            ))}
          </Titular>
          <Pendiente className="mt-6">
            Historia ampliada: origen, fecha de apertura, cambio de nombre, quiénes cocinan. Solo se publica lo que el restaurante confirme.
          </Pendiente>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#carta" className="btn-maiz">
              <IconoCarta />
              Conoce nuestra carta
            </a>
            <a href="#reservas" className="btn-cristal">
              Reservar una mesa
            </a>
          </div>
        </div>

        {fotos.length > 0 ? (
          <div className="grid grid-cols-2 gap-4">
            {fotos.slice(0, 3).map((f, i) => (
              <div key={f.clave} className={`overflow-hidden rounded-3xl ${i === 0 ? "col-span-2 aspect-[16/10]" : "aspect-square"}`}>
                <Foto clave={f.clave} alt={f.alt} sizes="(min-width: 1024px) 40vw, 90vw" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        ) : (
          <div className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center">
            <div aria-hidden="true" className="absolute inset-0 rounded-full border border-oro/20" />
            <div aria-hidden="true" className="absolute inset-[8%] rounded-full border border-dashed border-oro/15" />
            <div aria-hidden="true" className="absolute inset-[18%] rounded-full bg-rocoto/25 blur-3xl" />
            <img
              src="img/logo-320.webp"
              width={320}
              height={320}
              alt=""
              loading="lazy"
              className="relative w-[64%] rounded-full shadow-[0_30px_80px_-20px_rgba(0,0,0,.9)]"
            />
            {BORRADOR && (
              <span className="pendiente absolute -bottom-4 left-1/2 w-max max-w-[90%] -translate-x-1/2 text-center">
                Espacio para 1 a 3 fotos del local o del equipo
              </span>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

/* ───────────────────────── Reservas ───────────────────────── */
const hoyLocal = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const fechaLarga = (iso: string) => {
  const [a, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("es-CL", { weekday: "long", day: "numeric", month: "long" }).format(new Date(a, m - 1, d)).replace(",", "");
};

type Datos = { nombre: string; personas: string; fecha: string; hora: string; comentario: string };
type Errores = Partial<Record<keyof Datos, string>>;

export function Reservas() {
  const [datos, setDatos] = useState<Datos>({ nombre: "", personas: "2", fecha: "", hora: "", comentario: "" });
  const [errores, setErrores] = useState<Errores>({});
  const [enlace, setEnlace] = useState<string | null>(null);

  const cambiar = (k: keyof Datos) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setDatos((d) => ({ ...d, [k]: e.target.value }));
    setErrores((er) => ({ ...er, [k]: undefined }));
    setEnlace(null);
  };

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    const err: Errores = {};
    if (datos.nombre.trim().length < 2) err.nombre = "Escribe tu nombre.";
    if (!datos.fecha) err.fecha = "Elige una fecha.";
    else if (datos.fecha < hoyLocal()) err.fecha = "Esa fecha ya pasó.";
    if (!datos.hora) err.hora = "Elige una hora.";
    setErrores(err);
    const primero = Object.keys(err)[0];
    if (primero) {
      document.getElementById(`res-${primero}`)?.focus();
      return;
    }
    const n = Number(datos.personas);
    const msg =
      `Hola, Roccoto. Quisiera solicitar una reserva para ${n} ${n === 1 ? "persona" : "personas"} ` +
      `el ${fechaLarga(datos.fecha)} a las ${datos.hora}, a nombre de ${datos.nombre.trim()}.` +
      (datos.comentario.trim() ? ` Comentario: ${datos.comentario.trim()}.` : "") +
      " ¿Tienen disponibilidad?";
    const url = whatsapp(msg);
    setEnlace(url);
    window.open(url, "_blank", "noopener");
  };

  const props = (k: keyof Datos) => ({
    id: `res-${k}`,
    value: datos[k],
    onChange: cambiar(k),
    "aria-invalid": errores[k] ? true : undefined,
    "aria-describedby": errores[k] ? `err-${k}` : undefined,
  });
  const error = (k: keyof Datos) =>
    errores[k] ? (
      <p id={`err-${k}`} className="mt-1.5 text-sm font-medium text-rocoto-claro">
        {errores[k]}
      </p>
    ) : null;
  const etiqueta = "mb-2 block text-sm font-semibold";

  return (
    <section id="reservas" aria-labelledby="titulo-reservas" className="grano relative overflow-hidden bg-noche-900 py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/3 h-[26rem] w-[40rem] rounded-full bg-rocoto/20 blur-[140px]" />
      <div className="contenedor relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <Titular eyebrow="Reservas" id="titulo-reservas" titulo={<>Reserva tu <em>mesa</em></>}>
            <p>Completa tus datos y te llevamos a WhatsApp con el mensaje listo para enviar.</p>
          </Titular>
          <ol className="mt-10 space-y-6">
            {[
              ["Completa el formulario", "Fecha, hora y cuántas personas vienen."],
              ["Envía el mensaje por WhatsApp", `Se abre una conversación con el ${negocio.whatsapp.visible}.`],
              ["Te confirmamos", "La reserva queda lista cuando te respondamos con la disponibilidad."],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-maiz/40 font-titulo text-xl text-maiz">
                  {i + 1}
                </span>
                <span>
                  <span className="block font-semibold">{t}</span>
                  <span className="text-crema-suave">{d}</span>
                </span>
              </li>
            ))}
          </ol>
          <Pendiente className="mt-8">
            Condiciones de reserva (horario en que se aceptan, máximo de personas, anticipación). Hoy el formulario no limita horas porque el horario no
            está confirmado.
          </Pendiente>
        </div>

        <form noValidate onSubmit={enviar} className="vidrio rounded-[2rem] p-6 sm:p-9" aria-describedby="nota-reserva">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="res-nombre" className={etiqueta}>
                Nombre
              </label>
              <input {...props("nombre")} type="text" autoComplete="name" className="campo" placeholder="¿A nombre de quién?" />
              {error("nombre")}
            </div>
            <div>
              <label htmlFor="res-fecha" className={etiqueta}>
                Fecha
              </label>
              <input {...props("fecha")} type="date" min={hoyLocal()} className="campo [color-scheme:dark]" />
              {error("fecha")}
            </div>
            <div>
              <label htmlFor="res-hora" className={etiqueta}>
                Hora
              </label>
              <input {...props("hora")} type="time" step={900} className="campo [color-scheme:dark]" />
              {error("hora")}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="res-personas" className={etiqueta}>
                Personas
              </label>
              <select {...props("personas")} className="campo [color-scheme:dark]">
                {Array.from({ length: reservas.maxPersonas }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "persona" : "personas"}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="res-comentario" className={etiqueta}>
                Comentario <span className="font-normal text-crema-tenue">(opcional)</span>
              </label>
              <textarea
                id="res-comentario"
                value={datos.comentario}
                onChange={cambiar("comentario")}
                rows={3}
                maxLength={300}
                className="campo h-auto py-3"
                placeholder="Ej.: celebramos un cumpleaños, vamos con un coche de bebé…"
              />
            </div>
          </div>
          <button type="submit" className="btn-maiz mt-7 w-full">
            <IconoWhatsApp />
            Solicitar reserva por WhatsApp
          </button>
          <p id="nota-reserva" className="mt-4 text-center text-sm text-crema-tenue">
            Es una solicitud: la reserva se confirma cuando te respondamos por WhatsApp.
          </p>
          {enlace && (
            <p className="mt-4 rounded-xl border border-verde/40 bg-verde/10 p-4 text-center text-sm" role="status">
              Abrimos WhatsApp con tu solicitud. Si no se abrió,{" "}
              <a href={enlace} target="_blank" rel="noopener" className="font-semibold underline underline-offset-4">
                toca aquí para enviarla
              </a>
              .
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

/* ───────────────────────── Opiniones ───────────────────────── */
export function Opiniones() {
  const { fichaUrl, resenaUrl, resenasAprobadas } = google;
  return (
    <section id="opiniones" aria-labelledby="titulo-opiniones" className="relative bg-noche-950 py-20 sm:py-28">
      <div className="contenedor">
        <Titular eyebrow="Opiniones" id="titulo-opiniones" titulo={<>Lo que dicen <em>en Google</em></>}>
          <p>Las opiniones de quienes nos visitan están en nuestra ficha de Google. Si ya viniste, nos ayuda mucho que dejes la tuya.</p>
        </Titular>

        {resenasAprobadas.length > 0 && (
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {resenasAprobadas.map((r) => (
              <li key={r.autor + r.texto.slice(0, 10)} className="vidrio flex flex-col rounded-3xl p-7">
                <blockquote className="flex-1 font-titulo text-2xl leading-snug">“{r.texto}”</blockquote>
                <p className="mt-6 text-sm text-crema-tenue">
                  <span className="font-semibold text-crema">{r.autor}</span>
                  {r.fecha ? ` · ${r.fecha}` : ""} · Reseña publicada en Google
                </p>
              </li>
            ))}
          </ul>
        )}

        <Pendiente className="mt-8 max-w-2xl">
          Falta el enlace exacto de la ficha de Roccoto en Google Maps (Manuel Rodríguez 781). Con él se activan “Ver opiniones en Google” y “Dejar
          una reseña”. No se muestran reseñas, estrellas ni puntajes hasta contar con reseñas reales aprobadas. Esta sección no aparece en la versión
          pública mientras falten los enlaces.
        </Pendiente>

        {(fichaUrl || resenaUrl) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {fichaUrl && (
              <a href={fichaUrl} target="_blank" rel="noopener" className="btn-maiz">
                Ver opiniones en Google
              </a>
            )}
            {resenaUrl && (
              <a href={resenaUrl} target="_blank" rel="noopener" className="btn-cristal">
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
    <section aria-labelledby="titulo-galeria" className="grano relative overflow-hidden bg-noche-950 py-20 sm:py-28">
      <div className="contenedor relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Titular eyebrow={`Instagram · @${negocio.instagram.usuario}`} id="titulo-galeria" titulo={<>Pasa por <em>nuestra mesa</em></>} />
          <a href={negocio.instagram.url} target="_blank" rel="noopener" className="btn-cristal">
            <IconoInstagram />
            Seguir en Instagram
          </a>
        </div>
        {fotos.length > 0 && (
          <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {fotos.map((f) => (
              <li key={f.clave} className="group relative aspect-square overflow-hidden rounded-3xl bg-gradient-to-b from-noche-700 to-noche-800 ring-1 ring-white/5">
                <div aria-hidden="true" className="absolute inset-[20%] rounded-full bg-maiz/10 blur-2xl" />
                <Foto
                  clave={f.clave}
                  alt={f.alt}
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="relative h-full w-full object-contain p-3 drop-shadow-[0_20px_25px_rgba(0,0,0,.5)] transition-transform duration-700 ease-out group-hover:-rotate-6 group-hover:scale-105"
                />
              </li>
            ))}
          </ul>
        )}
        <Pendiente className="mt-6 max-w-2xl">
          Galería con fotos enviadas por el restaurante. Se pueden sumar más en src/content/sitio.ts (no es un feed en vivo de Instagram).
        </Pendiente>
      </div>
    </section>
  );
}

/* ───────────────────────── Visítanos ───────────────────────── */
export function Visitanos() {
  const [mapaCargado, setMapaCargado] = useState(false);
  const fila = "flex gap-4 border-b border-white/[0.07] py-4 text-lg";
  return (
    <section id="visitanos" aria-labelledby="titulo-visitanos" className="grano relative overflow-hidden bg-noche-900 py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -left-20 bottom-0 h-[26rem] w-[26rem] rounded-full bg-rocoto/25 blur-[140px]" />
      <div className="contenedor relative grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Titular eyebrow="Visítanos" id="titulo-visitanos" titulo={<>Te esperamos <em>en Copiapó</em></>} />
          <address className="mt-8 not-italic">
            <p className={fila}>
              <IconoMapa className="mt-1 h-5 w-5 shrink-0 text-maiz" />
              <span>
                {negocio.direccion.calle}
                <span className="block text-base text-crema-tenue">
                  {negocio.direccion.ciudad}, {negocio.direccion.region}
                </span>
              </span>
            </p>
            <div className={fila}>
              <IconoReloj className="mt-1 h-5 w-5 shrink-0 text-maiz" />
              {horario ? (
                <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">
                  {horario.map((h) => (
                    <div key={h.dias} className="contents">
                      <dt className="text-crema-suave">{h.dias}</dt>
                      <dd className="font-semibold">{h.horas}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p>
                  Consulta nuestro horario por{" "}
                  <a
                    href={whatsapp("Hola, Roccoto. ¿Cuál es su horario de atención?")}
                    target="_blank"
                    rel="noopener"
                    className="font-semibold text-maiz underline underline-offset-4"
                  >
                    WhatsApp
                  </a>
                </p>
              )}
            </div>
            <p className={fila}>
              <IconoWhatsApp className="mt-1 h-5 w-5 shrink-0 text-maiz" />
              <a href={whatsapp()} target="_blank" rel="noopener" className="hover:text-maiz">
                {negocio.whatsapp.visible}
              </a>
            </p>
            <p className={fila}>
              <IconoInstagram className="mt-1 h-5 w-5 shrink-0 text-maiz" />
              <a href={negocio.instagram.url} target="_blank" rel="noopener" className="hover:text-maiz">
                @{negocio.instagram.usuario}
              </a>
            </p>
            <p className={fila}>
              <IconoCorreo className="mt-1 h-5 w-5 shrink-0 text-maiz" />
              <a href={`mailto:${negocio.email}`} className="break-all hover:text-maiz">
                {negocio.email}
              </a>
            </p>
          </address>
          <Pendiente className="mt-6">Horario de atención (días y horas). No se indican delivery ni condiciones de reserva hasta confirmarlos.</Pendiente>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={mapa.comoLlegarUrl} target="_blank" rel="noopener" className="btn-maiz">
              <IconoMapa />
              Cómo llegar
            </a>
            <a href="#reservas" className="btn-cristal">
              Reservar
            </a>
          </div>
        </div>

        <div className="vidrio relative aspect-[4/3] overflow-hidden rounded-[2rem] lg:aspect-auto lg:min-h-[30rem]">
          {mapaCargado ? (
            <iframe
              title={`Mapa: ${direccionCompleta}`}
              src={mapa.embedUrl}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] bg-[size:40px_40px]"
              />
              <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-rocoto shadow-[0_0_0_10px_rgba(215,38,30,.18),0_0_0_22px_rgba(215,38,30,.08)]">
                <IconoMapa className="h-7 w-7 text-white" />
              </span>
              <p className="relative font-titulo text-3xl">{direccionCompleta}</p>
              <button type="button" onClick={() => setMapaCargado(true)} className="btn-cristal relative">
                Ver mapa aquí
              </button>
              <p className="relative max-w-xs text-xs text-crema-tenue">El mapa se carga desde Google Maps al presionar el botón.</p>
            </div>
          )}
        </div>
        <Pendiente className="lg:col-span-2">
          El mapa busca por dirección. Verificar que el marcador caiga en Manuel Rodríguez 781; con el enlace de la ficha de Google se puede fijar
          exactamente.
        </Pendiente>
      </div>
    </section>
  );
}

/* ───────────────────────── Pie ───────────────────────── */
export function Pie() {
  return (
    <footer className="border-t border-white/[0.06] bg-noche-950 pb-32 text-crema-suave lg:pb-0">
      <div className="contenedor grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Logo tam={56} />
            <span className="font-titulo text-4xl text-crema">Roccoto</span>
          </div>
          <p className="mt-4 max-w-xs">Restaurante de cocina peruana en Copiapó. Antes conocido como {negocio.nombreAnterior}.</p>
          <div className="greca mt-6 max-w-[11rem] opacity-60" aria-hidden="true" />
        </div>
        <nav aria-label="Pie de página">
          <p className="eyebrow text-maiz">Secciones</p>
          <ul className="mt-4 space-y-1">
            {enlacesNav.map((e) => (
              <li key={e.href}>
                <a href={e.href} className="inline-block py-1.5 hover:text-crema">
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
              <a href={whatsapp()} target="_blank" rel="noopener" className="inline-block py-1.5 hover:text-crema">
                WhatsApp {negocio.whatsapp.visible}
              </a>
            </li>
            <li>
              <a href={negocio.instagram.url} target="_blank" rel="noopener" className="inline-block py-1.5 hover:text-crema">
                Instagram @{negocio.instagram.usuario}
              </a>
            </li>
            <li>
              <a href={`mailto:${negocio.email}`} className="inline-block break-all py-1.5 hover:text-crema">
                {negocio.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/[0.06]">
        <p className="contenedor py-6 text-sm text-crema-tenue">
          © {new Date().getFullYear()} {negocio.razonSocial}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}

/* ───────────────────────── Barra inferior móvil ───────────────────────── */
export function BarraMovil() {
  const clase = "flex min-h-[54px] flex-1 flex-col items-center justify-center gap-0.5 rounded-2xl text-[0.72rem] font-semibold";
  return (
    <nav aria-label="Accesos rápidos" className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 lg:hidden">
      <div className="flex gap-1 rounded-[1.4rem] border border-white/10 bg-noche-900/80 p-1.5 text-crema shadow-[0_20px_50px_-10px_rgba(0,0,0,.8)] backdrop-blur-xl">
        <a href="#carta" className={clase}>
          <IconoCarta />
          Carta
        </a>
        <a href="#reservas" className={clase}>
          <IconoReloj />
          Reservar
        </a>
        <a href={mapa.comoLlegarUrl} target="_blank" rel="noopener" className={clase}>
          <IconoMapa />
          Cómo llegar
        </a>
        <a href={whatsapp()} target="_blank" rel="noopener" className={`${clase} bg-maiz text-noche-950`}>
          <IconoWhatsApp />
          WhatsApp
        </a>
      </div>
    </nav>
  );
}
