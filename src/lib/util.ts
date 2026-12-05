import { negocio } from "../content/sitio";
import { carta, type Plato } from "../content/carta";

/** Vista previa con marcadores de contenido pendiente (npm run build:borrador). */
export const BORRADOR = import.meta.env.VITE_BORRADOR === "1";

const fmt = new Intl.NumberFormat("es-CL");
export const precio = (n: number) => `$${fmt.format(n)}`;

export const textoPrecio = (p: Plato): string | null => {
  if (p.variantes?.length) return p.variantes.map((v) => `${v.etiqueta} ${precio(v.precio)}`).join(" · ");
  if (p.precio === null) return "Consultar precio";
  if (typeof p.precio === "number") return precio(p.precio);
  return null;
};

export const whatsapp = (mensaje = "Hola, Roccoto. Quisiera hacer una consulta.") =>
  `https://wa.me/${negocio.whatsapp.numero}?text=${encodeURIComponent(mensaje)}`;

export const whatsappPlato = (nombre: string) =>
  whatsapp(`Hola, Roccoto. Quisiera consultar por el plato ${nombre}.`);

export const buscarPlato = (id: string) => {
  for (const c of carta) {
    const p = c.items.find((i) => i.id === id);
    if (p) return { plato: p, categoria: c };
  }
  return null;
};

export const anclaPlato = (id: string) => `plato-${id}`;

export const normalizar = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
