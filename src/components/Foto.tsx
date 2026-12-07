import manifiesto from "../content/imagenes.json";
import { useIdioma } from "../i18n";

type Entrada = { ancho: number; alto: number; fuentes: { src: string; w: number }[] };
const imagenes = manifiesto as Record<string, Entrada>;

type Props = {
  clave: string;
  alt: string;
  sizes: string;
  prioridad?: boolean;
  className?: string;
};

/** Imagen responsiva con srcset webp, dimensiones fijas (sin saltos de diseño) y carga diferida. */
export function Foto({ clave, alt, sizes, prioridad = false, className }: Props) {
  // Rutas relativas: el sitio funciona en la raíz del dominio o en una subcarpeta (y en /en/, /pt/).
  const { raiz: base } = useIdioma();
  const img = imagenes[clave];
  if (!img) return null;
  const mayor = img.fuentes[img.fuentes.length - 1];
  return (
    <img
      src={base + mayor.src}
      srcSet={img.fuentes.map((f) => `${base}${f.src} ${f.w}w`).join(", ")}
      sizes={sizes}
      width={img.ancho}
      height={img.alto}
      alt={alt}
      loading={prioridad ? "eager" : "lazy"}
      // @ts-expect-error atributo válido en HTML, aún no tipado en React 18
      fetchpriority={prioridad ? "high" : undefined}
      decoding={prioridad ? "sync" : "async"}
      className={className}
    />
  );
}

export const existeFoto = (clave: string) => clave in imagenes;
