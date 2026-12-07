import { createContext, useContext, type ReactNode } from "react";
import { carta, notaPrecios, type Categoria } from "../content/carta";
import { traduccionesCarta } from "../content/carta.traducciones";
import { diccionarios, idiomas, type Idioma } from "./textos";

export type { Idioma } from "./textos";
export { idiomas } from "./textos";

/** Texto del contenido editable: un string (igual en todos los idiomas) o una versión por idioma. */
export type Texto = string | { es: string; en?: string; pt?: string };
export const tx = (t: Texto, idioma: Idioma) => (typeof t === "string" ? t : t[idioma] ?? t.es);

const Contexto = createContext<Idioma>("es");

export function ProveedorIdioma({ idioma, children }: { idioma: Idioma; children: ReactNode }) {
  return <Contexto.Provider value={idioma}>{children}</Contexto.Provider>;
}

/**
 * Idioma actual, sus textos y la ruta a la raíz del sitio.
 * Las páginas en inglés y portugués viven en /en/ y /pt/, así que sus archivos (imágenes) están en "../".
 */
export function useIdioma() {
  const idioma = useContext(Contexto);
  return {
    idioma,
    t: diccionarios[idioma],
    raiz: idioma === "es" ? "" : "../",
    locale: idiomas.find((i) => i.id === idioma)!.locale,
  };
}

/** Plato con nombre y descripción en el idioma de la página. `original` = nombre en español cuando difiere. */
export type PlatoLocal = Categoria["items"][number] & { original?: string };
export type CategoriaLocal = Omit<Categoria, "items"> & { items: PlatoLocal[] };

const cache: Partial<Record<Idioma, { carta: CategoriaLocal[]; notaPrecios: string }>> = {};

export function cartaEn(idioma: Idioma) {
  if (cache[idioma]) return cache[idioma]!;
  if (idioma === "es") return (cache.es = { carta, notaPrecios });
  const tr = traduccionesCarta[idioma];
  const local: CategoriaLocal[] = carta.map((c) => ({
    ...c,
    titulo: tr.categorias[c.id] ?? c.titulo,
    grupo: c.grupo && (tr.grupos[c.grupo] ?? c.grupo),
    nota: c.nota && (tr.notas[c.nota] ?? c.nota),
    items: c.items.map((p) => {
      const [nombre, descripcion] = tr.platos[p.id] ?? [null];
      return {
        ...p,
        nombre: nombre ?? p.nombre,
        original: nombre && nombre !== p.nombre ? p.nombre : undefined,
        descripcion: p.descripcion ? descripcion ?? p.descripcion : undefined,
        variantes: p.variantes?.map((v) => ({ ...v, etiqueta: tr.variantes[v.etiqueta] ?? v.etiqueta })),
      };
    }),
  }));
  return (cache[idioma] = { carta: local, notaPrecios: tr.notaPrecios });
}

export function useCarta() {
  return cartaEn(useContext(Contexto));
}
