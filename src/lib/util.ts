import { negocio } from "../content/sitio";
import type { CategoriaLocal, PlatoLocal } from "../i18n";

/** Vista previa con marcadores de contenido pendiente (npm run build:borrador). */
export const BORRADOR = import.meta.env.VITE_BORRADOR === "1";

// Los precios siempre en pesos chilenos con formato chileno ($12.900), en cualquier idioma.
const fmt = new Intl.NumberFormat("es-CL");
export const precio = (n: number) => `$${fmt.format(n)}`;

export const textoPrecio = (p: PlatoLocal, consultarPrecio: string): string | null => {
  if (p.variantes?.length) return p.variantes.map((v) => `${v.etiqueta} ${precio(v.precio)}`).join(" · ");
  if (p.precio === null) return consultarPrecio;
  if (typeof p.precio === "number") return precio(p.precio);
  return null;
};

export const whatsapp = (mensaje: string) => `https://wa.me/${negocio.whatsapp.numero}?text=${encodeURIComponent(mensaje)}`;

/** Nombre con el que el restaurante reconoce el plato (el original en español). */
export const nombreParaPedir = (p: PlatoLocal) => p.original ?? p.nombre;

export const buscarPlato = (carta: CategoriaLocal[], id: string) => {
  for (const c of carta) {
    const p = c.items.find((i) => i.id === id);
    if (p) return { plato: p, categoria: c };
  }
  return null;
};

export const anclaPlato = (id: string) => `plato-${id}`;

export const normalizar = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
