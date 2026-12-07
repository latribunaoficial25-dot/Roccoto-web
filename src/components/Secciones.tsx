import { useEffect, useState, type FormEvent } from "react";
import { fotosHistoria, galeria, google, horario, mapa, negocio, reservas, textos, type Foto as TFoto } from "../content/sitio";
import { tx, useIdioma } from "../i18n";
import { BORRADOR, whatsapp } from "../lib/util";
import { existeFoto, Foto } from "./Foto";
import { Logo, useEnlacesNav } from "./Encabezado";
import { IconoCarta, IconoCorreo, IconoEstrella, IconoFlecha, IconoInstagram, IconoMaletin, IconoMapa, IconoReloj, IconoWhatsApp } from "./Iconos";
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
  const { idioma, t, raiz } = useIdioma();
  const fotos = visibles(fotosHistoria);
  return (
    <section id="historia" aria-labelledby="titulo-historia" className="grano relative overflow-hidden bg-noche-950 py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-10 h-[28rem] w-[28rem] rounded-full bg-maiz/10 blur-[130px]" />
      <div className="contenedor relative grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-20">
        <div>
          <Titular
            eyebrow={t.historia.eyebrow}
            id="titulo-historia"
            titulo={
              <>
                {t.historia.titulo[0]} <em className="text-rocoto-claro">{t.historia.titulo[1]}</em>
              </>
            }
          >
            {textos.historia.map((p, i) => (
              <p key={i}>{tx(p, idioma)}</p>
            ))}
          </Titular>
          <Pendiente className="mt-6">
            Historia ampliada: origen, fecha de apertura, cambio de nombre, quiénes cocinan. Solo se publica lo que el restaurante confirme.
          </Pendiente>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#carta" className="btn-maiz">
              <IconoCarta />
              {t.historia.conoce}
            </a>
            <a href="#reservas" className="btn-cristal">
              {t.encabezado.reservarMesa}
            </a>
          </div>
        </div>

        {fotos.length > 0 ? (
          <div className="grid grid-cols-2 gap-4">
            {fotos.slice(0, 3).map((f, i) => (
              <div key={f.clave} className={`overflow-hidden rounded-3xl ${i === 0 ? "col-span-2 aspect-[16/10]" : "aspect-square"}`}>
                <Foto clave={f.clave} alt={tx(f.alt, idioma)} sizes="(min-width: 1024px) 40vw, 90vw" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        ) : (
          <div className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center">
            <div aria-hidden="true" className="absolute inset-0 rounded-full border border-oro/20" />
            <div aria-hidden="true" className="absolute inset-[8%] rounded-full border border-dashed border-oro/15" />
            <div aria-hidden="true" className="absolute inset-[18%] rounded-full bg-rocoto/25 blur-3xl" />
            <img
              src={`${raiz}img/logo-320.webp`}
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
const fechaLarga = (iso: string, locale: string) => {
  const [a, m, d] = iso.split("-").map(Number);
  const f = new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long" }).format(new Date(a, m - 1, d));
  // Español: "sábado, 19 de diciembre" → "sábado 19 de diciembre". Inglés y portugués mantienen la coma.
  return locale.startsWith("es") ? f.replace(",", "") : f;
};

type Datos = { nombre: string; personas: string; fecha: string; hora: string; comentario: string };
type Errores = Partial<Record<keyof Datos, string>>;

type DatosEmpresa = { empresa: string; contacto: string; personas: string; fecha: string; detalle: string };
type ErroresEmpresa = Partial<Record<keyof DatosEmpresa, string>>;
type Modo = "mesa" | "empresa";

export function Reservas() {
  const { t, locale } = useIdioma();
  const r = t.reservas;
  const em = t.empresas;
  const [modo, setModo] = useState<Modo>("mesa");
  const [datos, setDatos] = useState<Datos>({ nombre: "", personas: "2", fecha: "", hora: "", comentario: "" });
  const [errores, setErrores] = useState<Errores>({});
  const [empresa, setEmpresa] = useState<DatosEmpresa>({ empresa: "", contacto: "", personas: "", fecha: "", detalle: "" });
  const [erroresEmp, setErroresEmp] = useState<ErroresEmpresa>({});
  const [enlace, setEnlace] = useState<string | null>(null);

  // El enlace #cotizaciones abre directamente el formulario para empresas.
  useEffect(() => {
    const revisar = () => location.hash === "#cotizaciones" && setModo("empresa");
    revisar();
    window.addEventListener("hashchange", revisar);
    return () => window.removeEventListener("hashchange", revisar);
  }, []);

  const elegir = (m: Modo) => {
    setModo(m);
    setEnlace(null);
  };
  const irAEmpresas = () => {
    elegir("empresa");
    const form = document.getElementById("form-reservas");
    if (form && form.getBoundingClientRect().top > innerHeight * 0.5) {
      form.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    }
    requestAnimationFrame(() => document.getElementById("emp-empresa")?.focus({ preventScroll: true }));
  };

  const cambiar = (k: keyof Datos) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setDatos((d) => ({ ...d, [k]: e.target.value }));
    setErrores((er) => ({ ...er, [k]: undefined }));
    setEnlace(null);
  };
  const cambiarEmp = (k: keyof DatosEmpresa) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setEmpresa((d) => ({ ...d, [k]: e.target.value }));
    setErroresEmp((er) => ({ ...er, [k]: undefined }));
    setEnlace(null);
  };

  const abrir = (msg: string) => {
    const url = whatsapp(msg);
    setEnlace(url);
    window.open(url, "_blank", "noopener");
  };

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    if (modo === "empresa") {
      const err: ErroresEmpresa = {};
      if (empresa.empresa.trim().length < 2) err.empresa = em.errEmpresa;
      if (empresa.contacto.trim().length < 2) err.contacto = r.errNombre;
      if (!(Number(empresa.personas) > 0)) err.personas = em.errPersonas;
      if (empresa.fecha && empresa.fecha < hoyLocal()) err.fecha = r.errPasada;
      setErroresEmp(err);
      const primero = Object.keys(err)[0];
      if (primero) return document.getElementById(`emp-${primero}`)?.focus();
      return abrir(
        t.wa.cotizacion({
          empresa: empresa.empresa.trim(),
          contacto: empresa.contacto.trim(),
          personas: String(Number(empresa.personas)),
          fecha: empresa.fecha ? fechaLarga(empresa.fecha, locale) : "",
          detalle: empresa.detalle.trim(),
        }),
      );
    }
    const err: Errores = {};
    if (datos.nombre.trim().length < 2) err.nombre = r.errNombre;
    if (!datos.fecha) err.fecha = r.errFecha;
    else if (datos.fecha < hoyLocal()) err.fecha = r.errPasada;
    if (!datos.hora) err.hora = r.errHora;
    setErrores(err);
    const primero = Object.keys(err)[0];
    if (primero) return document.getElementById(`res-${primero}`)?.focus();
    abrir(
      t.wa.reserva({
        personas: Number(datos.personas),
        fecha: fechaLarga(datos.fecha, locale),
        hora: datos.hora,
        nombre: datos.nombre.trim(),
        comentario: datos.comentario.trim(),
      }),
    );
  };

  const props = (k: keyof Datos) => ({
    id: `res-${k}`,
    value: datos[k],
    onChange: cambiar(k),
    "aria-invalid": errores[k] ? true : undefined,
    "aria-describedby": errores[k] ? `err-res-${k}` : undefined,
  });
  const propsEmp = (k: keyof DatosEmpresa) => ({
    id: `emp-${k}`,
    value: empresa[k],
    onChange: cambiarEmp(k),
    "aria-invalid": erroresEmp[k] ? true : undefined,
    "aria-describedby": erroresEmp[k] ? `err-emp-${k}` : undefined,
  });
  const mensajeError = (id: string, texto?: string) =>
    texto ? (
      <p id={id} className="mt-1.5 text-sm font-medium text-rocoto-claro">
        {texto}
      </p>
    ) : null;
  const etiqueta = "mb-2 block text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-crema-suave";
  const opcional = <span className="font-normal normal-case tracking-normal text-crema-tenue">{r.opcional}</span>;

  return (
    <section id="reservas" aria-labelledby="titulo-reservas" className="grano relative overflow-hidden bg-noche-950 py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/4 h-[30rem] w-[30rem] rounded-full bg-rocoto/20 blur-[150px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 bottom-0 h-[26rem] w-[26rem] rounded-full bg-oro/15 blur-[150px]" />
      <div id="cotizaciones" className="absolute top-0" aria-hidden="true" />

      <div className="contenedor relative">
        <div className="rounded-[2.5rem] bg-gradient-to-br from-oro/50 via-white/[0.06] to-rocoto/40 p-px shadow-[0_50px_120px_-40px_rgba(0,0,0,.9)]">
          <div className="grid overflow-hidden rounded-[calc(2.5rem-1px)] bg-noche-900/95 lg:grid-cols-[0.95fr_1.05fr]">
            {/* Panel de presentación */}
            <div className="relative overflow-hidden p-7 sm:p-12">
              <p
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 -left-2 select-none whitespace-nowrap font-titulo text-[7rem] italic leading-none text-transparent [-webkit-text-stroke:1px_rgba(201,163,106,.12)] sm:text-[9rem]"
              >
                Roccoto
              </p>
              <div className="relative">
                <p className="eyebrow text-maiz">{r.eyebrow}</p>
                <h2 id="titulo-reservas" className="mt-3 text-5xl leading-[0.95] sm:text-6xl">
                  {r.titulo[0]} <em className="text-maiz">{r.titulo[1]}</em>
                </h2>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-crema-suave">{r.intro}</p>

                <ol className="mt-9 border-t border-white/[0.07]">
                  {r.pasos(negocio.whatsapp.visible).map(([paso, d], i) => (
                    <li key={paso} className="flex items-baseline gap-5 border-b border-white/[0.07] py-3.5 sm:py-4">
                      <span className="w-8 shrink-0 font-titulo text-2xl italic leading-none text-oro">{String(i + 1).padStart(2, "0")}</span>
                      <span>
                        <span className="block font-semibold">{paso}</span>
                        <span className="hidden text-[0.95rem] text-crema-suave sm:block">{d}</span>
                      </span>
                    </li>
                  ))}
                </ol>

                <div className="mt-9 rounded-3xl border border-oro/25 bg-gradient-to-br from-oro/[0.12] to-transparent p-5 sm:p-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-oro/15 text-oro">
                      <IconoMaletin />
                    </span>
                    <div>
                      <p className="eyebrow text-[0.65rem] text-oro">{em.eyebrow}</p>
                      <h3 className="mt-1 text-2xl leading-tight sm:text-3xl">{em.titulo}</h3>
                      <p className="mt-2 text-[0.95rem] leading-relaxed text-crema-suave">{em.texto}</p>
                      <button type="button" onClick={irAEmpresas} className="btn-cristal mt-4 min-h-[44px] whitespace-nowrap px-5 text-sm">
                        {em.cta}
                        <IconoFlecha className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
                <Pendiente className="mt-6">
                  Condiciones de reserva (horario en que se aceptan, máximo de personas, anticipación). Hoy el formulario no limita horas porque el horario
                  no está confirmado.
                </Pendiente>
              </div>
            </div>

            {/* Formulario */}
            <form
              id="form-reservas"
              noValidate
              onSubmit={enviar}
              aria-describedby="nota-reserva"
              className="relative scroll-mt-24 border-t border-white/[0.07] bg-white/[0.02] p-7 sm:p-12 lg:border-l lg:border-t-0"
            >
              <div role="group" aria-label={r.eyebrow} className="grid grid-cols-2 gap-1 rounded-full border border-white/10 bg-noche-950/70 p-1">
                {(["mesa", "empresa"] as Modo[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    aria-pressed={modo === m}
                    onClick={() => elegir(m)}
                    className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-3 text-center text-sm font-semibold leading-tight transition-all duration-300 ${
                      modo === m ? "bg-crema text-noche-950 shadow-[0_8px_24px_-8px_rgba(244,236,223,.45)]" : "text-crema-suave hover:text-crema"
                    }`}
                  >
                    {m === "empresa" && <IconoMaletin className="hidden h-4 w-4 shrink-0 sm:block" />}
                    {m === "mesa" ? em.modoMesa : em.modoEmpresa}
                  </button>
                ))}
              </div>

              {modo === "mesa" ? (
                <div key="mesa" className="animate-entrar mt-8 grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-5">
                  <div className="col-span-2">
                    <label htmlFor="res-nombre" className={etiqueta}>
                      {r.nombre}
                    </label>
                    <input {...props("nombre")} type="text" autoComplete="name" className="campo" placeholder={r.nombrePh} />
                    {mensajeError("err-res-nombre", errores.nombre)}
                  </div>
                  <div>
                    <label htmlFor="res-fecha" className={etiqueta}>
                      {r.fecha}
                    </label>
                    <input {...props("fecha")} type="date" min={hoyLocal()} className="campo [color-scheme:dark]" />
                    {mensajeError("err-res-fecha", errores.fecha)}
                  </div>
                  <div>
                    <label htmlFor="res-hora" className={etiqueta}>
                      {r.hora}
                    </label>
                    <input {...props("hora")} type="time" step={900} className="campo [color-scheme:dark]" />
                    {mensajeError("err-res-hora", errores.hora)}
                  </div>
                  <div className="col-span-2">
                    <label htmlFor="res-personas" className={etiqueta}>
                      {r.personas}
                    </label>
                    <select {...props("personas")} className="campo [color-scheme:dark]">
                      {Array.from({ length: reservas.maxPersonas }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n}>
                          {r.persona(n)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label htmlFor="res-comentario" className={etiqueta}>
                      {r.comentario} {opcional}
                    </label>
                    <textarea {...props("comentario")} rows={3} maxLength={300} className="campo h-auto py-3" placeholder={r.comentarioPh} />
                  </div>
                </div>
              ) : (
                <div key="empresa" className="animate-entrar mt-8 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="emp-empresa" className={etiqueta}>
                      {em.empresa}
                    </label>
                    <input {...propsEmp("empresa")} type="text" autoComplete="organization" className="campo" placeholder={em.empresaPh} />
                    {mensajeError("err-emp-empresa", erroresEmp.empresa)}
                  </div>
                  <div>
                    <label htmlFor="emp-contacto" className={etiqueta}>
                      {em.contacto}
                    </label>
                    <input {...propsEmp("contacto")} type="text" autoComplete="name" className="campo" placeholder={em.contactoPh} />
                    {mensajeError("err-emp-contacto", erroresEmp.contacto)}
                  </div>
                  <div>
                    <label htmlFor="emp-personas" className={etiqueta}>
                      {em.personas}
                    </label>
                    <input {...propsEmp("personas")} type="number" inputMode="numeric" min={1} className="campo" placeholder="30" />
                    {mensajeError("err-emp-personas", erroresEmp.personas)}
                  </div>
                  <div>
                    <label htmlFor="emp-fecha" className={etiqueta}>
                      {em.fecha} {opcional}
                    </label>
                    <input {...propsEmp("fecha")} type="date" min={hoyLocal()} className="campo [color-scheme:dark]" />
                    {mensajeError("err-emp-fecha", erroresEmp.fecha)}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="emp-detalle" className={etiqueta}>
                      {em.detalle} {opcional}
                    </label>
                    <textarea {...propsEmp("detalle")} rows={4} maxLength={500} className="campo h-auto py-3" placeholder={em.detallePh} />
                  </div>
                </div>
              )}

              <button type="submit" className="btn-maiz mt-8 w-full">
                <IconoWhatsApp />
                {modo === "mesa" ? r.enviar : em.enviar}
              </button>
              <p id="nota-reserva" className="mt-4 text-center text-sm text-crema-tenue">
                {modo === "mesa" ? r.nota : em.nota}
              </p>
              {enlace && (
                <p className="mt-4 rounded-xl border border-verde/40 bg-verde/10 p-4 text-center text-sm" role="status">
                  {r.abierto}{" "}
                  <a href={enlace} target="_blank" rel="noopener" className="font-semibold underline underline-offset-4">
                    {r.tocaAqui}
                  </a>
                  .
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Opiniones ───────────────────────── */
export function Opiniones() {
  const { idioma, t } = useIdioma();
  const o = t.opiniones;
  const { fichaUrl, resenaUrl, resenasAprobadas } = google;
  return (
    <section id="opiniones" aria-labelledby="titulo-opiniones" className="relative bg-noche-950 py-20 sm:py-28">
      <div className="contenedor">
        <Titular
          eyebrow={o.eyebrow}
          id="titulo-opiniones"
          titulo={
            <>
              {o.titulo[0]} <em>{o.titulo[1]}</em>
            </>
          }
        >
          <p>{o.texto}</p>
        </Titular>

        {resenasAprobadas.length > 0 && (
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {resenasAprobadas.map((r) => {
              const fotos = visibles(r.fotos ?? []);
              const traducida = idioma !== "es" && typeof r.texto !== "string" && !!r.texto[idioma];
              return (
                <li key={r.autor + tx(r.texto, "es").slice(0, 10)} className="vidrio flex flex-col rounded-3xl p-7">
                  {r.estrellas && (
                    <p className="flex gap-1 text-maiz" role="img" aria-label={o.estrellas(r.estrellas)}>
                      {Array.from({ length: 5 }, (_, i) => (
                        <IconoEstrella key={i} className={`h-4 w-4 ${i < r.estrellas! ? "fill-current" : "opacity-30"}`} />
                      ))}
                    </p>
                  )}
                  <blockquote className={`flex-1 font-titulo text-2xl leading-snug ${r.estrellas ? "mt-4" : ""}`} lang={traducida ? undefined : "es"}>
                    “{tx(r.texto, idioma)}”
                  </blockquote>
                  {traducida && <p className="mt-2 text-xs italic text-crema-tenue">{o.traducida}</p>}
                  {r.puntajes && (
                    <ul className="mt-4 flex flex-wrap gap-2 text-xs">
                      {(Object.entries(r.puntajes) as [keyof typeof o.aspectos, number][]).map(([k, n]) => (
                        <li key={k} className="rounded-full border border-white/10 px-3 py-1 text-crema-suave">
                          {o.aspectos[k]} <span className="font-semibold text-maiz">{n}/5</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {fotos.length > 0 && (
                    <ul className="mt-5 flex gap-2">
                      {fotos.map((f) => (
                        <li key={f.clave} className="relative h-16 w-16 overflow-hidden rounded-xl ring-1 ring-white/10">
                          <Foto clave={f.clave} alt={tx(f.alt, idioma)} sizes="64px" className="h-full w-full object-cover" />
                          {!f.confirmada && BORRADOR && <span className="absolute inset-x-0 bottom-0 bg-[#FCEBC0] text-center text-[9px] font-bold text-noche-950">PENDIENTE</span>}
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="mt-6 text-sm text-crema-tenue">
                    <span className="font-semibold text-crema">{r.autor}</span>
                    {r.fecha ? ` · ${tx(r.fecha, idioma)}` : ""} · {o.publicada}
                  </p>
                </li>
              );
            })}
          </ul>
        )}

        <Pendiente className="mt-8 max-w-2xl">
          Reseña copiada textualmente (se respetan las faltas de ortografía del original). Las fotos de las reseñas son de sus autores: solo se publican
          con su permiso y en mejor resolución. Se pueden sumar más reseñas en src/content/sitio.ts. Para “Dejar una reseña” falta el enlace “Pedir
          reseñas” del Perfil de Empresa de Google.
        </Pendiente>

        {(fichaUrl || resenaUrl) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {fichaUrl && (
              <a href={fichaUrl} target="_blank" rel="noopener" className="btn-maiz">
                {o.ver}
              </a>
            )}
            {resenaUrl && (
              <a href={resenaUrl} target="_blank" rel="noopener" className="btn-cristal">
                <IconoEstrella />
                {o.dejar}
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
  const { idioma, t } = useIdioma();
  const fotos = visibles(galeria);
  return (
    <section aria-labelledby="titulo-galeria" className="grano relative overflow-hidden bg-noche-950 py-20 sm:py-28">
      <div className="contenedor relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Titular eyebrow={`Instagram · @${negocio.instagram.usuario}`} id="titulo-galeria" titulo={
              <>
                {t.galeria.titulo[0]} <em>{t.galeria.titulo[1]}</em>
              </>
            }
          />
          <a href={negocio.instagram.url} target="_blank" rel="noopener" className="btn-cristal">
            <IconoInstagram />
            {t.galeria.seguir}
          </a>
        </div>
        {fotos.length > 0 && (
          <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {fotos.map((f) => (
              <li key={f.clave} className="group relative aspect-square overflow-hidden rounded-3xl bg-gradient-to-b from-noche-700 to-noche-800 ring-1 ring-white/5">
                <div aria-hidden="true" className="absolute inset-[20%] rounded-full bg-maiz/10 blur-2xl" />
                <Foto
                  clave={f.clave}
                  alt={tx(f.alt, idioma)}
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
  const { idioma, t } = useIdioma();
  const v = t.visitanos;
  const [mapaCargado, setMapaCargado] = useState(false);
  const fila = "flex gap-4 border-b border-white/[0.07] py-4 text-lg";
  return (
    <section id="visitanos" aria-labelledby="titulo-visitanos" className="grano relative overflow-hidden bg-noche-900 py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -left-20 bottom-0 h-[26rem] w-[26rem] rounded-full bg-rocoto/25 blur-[140px]" />
      <div className="contenedor relative grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Titular
            eyebrow={v.eyebrow}
            id="titulo-visitanos"
            titulo={
              <>
                {v.titulo[0]} <em>{v.titulo[1]}</em>
              </>
            }
          />
          <address className="mt-8 not-italic">
            <p className={fila}>
              <IconoMapa className="mt-1 h-5 w-5 shrink-0 text-maiz" />
              <span>
                {negocio.direccion.calle}
                <span className="block text-base text-crema-tenue">
                  {negocio.direccion.ciudad}, {v.region}
                </span>
              </span>
            </p>
            <div className={fila}>
              <IconoReloj className="mt-1 h-5 w-5 shrink-0 text-maiz" />
              {horario ? (
                <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">
                  {horario.map((h) => (
                    <div key={tx(h.dias, "es")} className="contents">
                      <dt className="text-crema-suave">{tx(h.dias, idioma)}</dt>
                      <dd className="font-semibold">{tx(h.horas, idioma)}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p>
                  {v.consultaHorario}{" "}
                  <a
                    href={whatsapp(t.wa.horario)}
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
              <a href={whatsapp(t.wa.consulta)} target="_blank" rel="noopener" className="hover:text-maiz">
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
              {v.comoLlegar}
            </a>
            <a href="#reservas" className="btn-cristal">
              {v.reservar}
            </a>
          </div>
        </div>

        <div className="vidrio relative aspect-[4/3] overflow-hidden rounded-[2rem] lg:aspect-auto lg:min-h-[30rem]">
          {mapaCargado ? (
            <iframe
              title={v.mapa(direccionCompleta)}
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
                {v.verMapa}
              </button>
              <p className="relative max-w-xs text-xs text-crema-tenue">{v.notaMapa}</p>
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
  const { t } = useIdioma();
  const enlacesNav = useEnlacesNav();
  return (
    <footer className="border-t border-white/[0.06] bg-noche-950 pb-32 text-crema-suave lg:pb-0">
      <div className="contenedor grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Logo tam={56} />
            <span className="font-titulo text-4xl text-crema">Roccoto</span>
          </div>
          <p className="mt-4 max-w-xs">{t.pie.descripcion(negocio.nombreAnterior)}</p>
          <div className="greca mt-6 max-w-[11rem] opacity-60" aria-hidden="true" />
        </div>
        <nav aria-label={t.pie.aria}>
          <p className="eyebrow text-maiz">{t.pie.secciones}</p>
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
          <p className="eyebrow text-maiz">{t.pie.contacto}</p>
          <ul className="mt-4 space-y-1">
            <li className="py-1.5">{direccionCompleta}</li>
            <li>
              <a href={whatsapp(t.wa.consulta)} target="_blank" rel="noopener" className="inline-block py-1.5 hover:text-crema">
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
          © {new Date().getFullYear()} {negocio.razonSocial}. {t.pie.derechos}
        </p>
      </div>
    </footer>
  );
}

/* ───────────────────────── Barra inferior móvil ───────────────────────── */
export function BarraMovil() {
  const { t } = useIdioma();
  const clase = "flex min-h-[54px] flex-1 flex-col items-center justify-center gap-0.5 rounded-2xl text-[0.72rem] font-semibold";
  return (
    <nav aria-label={t.barra.aria} className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 lg:hidden">
      <div className="flex gap-1 rounded-[1.4rem] border border-white/10 bg-noche-900/80 p-1.5 text-crema shadow-[0_20px_50px_-10px_rgba(0,0,0,.8)] backdrop-blur-xl">
        <a href="#carta" className={clase}>
          <IconoCarta />
          {t.barra.carta}
        </a>
        <a href="#reservas" className={clase}>
          <IconoReloj />
          {t.barra.reservar}
        </a>
        <a href={mapa.comoLlegarUrl} target="_blank" rel="noopener" className={clase}>
          <IconoMapa />
          {t.barra.comoLlegar}
        </a>
        <a href={whatsapp(t.wa.consulta)} target="_blank" rel="noopener" className={`${clase} bg-maiz text-noche-950`}>
          <IconoWhatsApp />
          WhatsApp
        </a>
      </div>
    </nav>
  );
}
