/**
 * CONTENIDO EDITABLE DEL SITIO
 * Todo lo que el restaurante puede necesitar cambiar está aquí: contacto, enlaces,
 * horario, historia, platos del carrusel, fotos y enlaces de Google.
 *
 * Regla general: si un dato no está confirmado, déjalo en `null`.
 * La versión pública oculta automáticamente lo que esté en `null`;
 * la vista previa ("borrador") lo muestra como marcador pendiente.
 */

export const negocio = {
  marca: "Roccoto",
  razonSocial: "Roccoto SpA",
  nombreAnterior: "Ají Rocoto",
  cocina: "Peruana",
  direccion: {
    calle: "Manuel Rodríguez 781",
    ciudad: "Copiapó",
    region: "Región de Atacama",
    pais: "Chile",
    codigoPais: "CL",
  },
  whatsapp: {
    numero: "56954919957",
    visible: "+56 9 5491 9957",
  },
  email: "ajirocotocopiapo@gmail.com",
  instagram: {
    usuario: "aji_rocoto_copiapo",
    url: "https://www.instagram.com/aji_rocoto_copiapo/",
  },
  /** Carta en línea actual. */
  cartaEnLinea: "https://carta-roccoto-spa.netlify.app/",
  /** Ruta a un PDF de la carta dentro de /public (p. ej. "carta-roccoto.pdf"). null = no se ofrece descarga. */
  cartaPdf: null as string | null,
};

/**
 * HORARIO — pendiente de confirmar. Ejemplo de formato:
 * [{ dias: "Lunes a viernes", horas: "12:00 a 23:00" }, { dias: "Domingo", horas: "Cerrado" }]
 */
export const horario: { dias: string; horas: string }[] | null = null;

/**
 * GOOGLE — pega aquí los enlaces exactos de la ficha de Roccoto en Google Maps.
 * fichaUrl: enlace "Compartir" de la ficha (abre las opiniones).
 * resenaUrl: enlace "Pedir reseñas" desde el Perfil de Empresa de Google.
 * Mientras ambos estén en null, la sección Opiniones no aparece en la versión pública.
 */
export const google = {
  fichaUrl: null as string | null,
  resenaUrl: null as string | null,
  /**
   * Reseñas reales copiadas de Google, SOLO con autorización del restaurante.
   * Se muestran como citas publicadas en Google (no como un feed en vivo).
   * Formato: { texto: "...", autor: "Nombre como aparece en Google", fecha: "marzo 2026" }
   */
  resenasAprobadas: [] as { texto: string; autor: string; fecha?: string }[],
};

/** Ubicación en mapa. Se busca por dirección; reemplaza por el enlace de la ficha cuando esté verificada. */
const consultaMapa = encodeURIComponent(
  `Roccoto, ${negocio.direccion.calle}, ${negocio.direccion.ciudad}, Chile`,
);
export const mapa = {
  comoLlegarUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${negocio.direccion.calle}, ${negocio.direccion.ciudad}, Chile`,
  )}`,
  embedUrl: `https://www.google.com/maps?q=${consultaMapa}&output=embed`,
};

/** Textos principales. */
export const textos = {
  heroTitulo: "El sabor del Perú, aquí en Copiapó",
  heroBajada: "Descubre nuestros platos y encuentra tu próximo favorito en Roccoto",
  carruselTitulo: "Sabores que tienes que probar",
  historia: [
    "Roccoto, antes conocido como Ají Rocoto, es un restaurante de cocina peruana en Copiapó. Nuestra propuesta reúne preparaciones como el ceviche, el chaufa, las causas y el pollo a la brasa, para compartir los sabores del Perú alrededor de la mesa.",
  ],
};

/**
 * FOTOS
 * Cada foto se identifica por su ruta dentro de /fotos sin extensión (p. ej. "platos/ceviche").
 * Después de agregar o cambiar archivos en /fotos, ejecuta `npm run imagenes`.
 * confirmada: el restaurante confirmó que la foto es suya y que corresponde a lo indicado.
 * Las fotos no confirmadas solo aparecen en la vista previa.
 */
export type Foto = { clave: string; alt: string; confirmada: boolean };

/**
 * CARRUSEL 3D "Sabores que tienes que probar" — selección provisoria y editable.
 * platoId: debe coincidir con un `id` de src/content/carta.ts (de ahí salen nombre, categoría y precio).
 * descripcion: breve, basada en la descripción real de la carta.
 * acento: color del resplandor detrás del plato y de los detalles de ese plato.
 * foto: idealmente PNG/WebP con fondo transparente, cuadrada (1254 px o más), guardada en fotos/platos/.
 */
export type Destacado = {
  platoId: string;
  descripcion: string;
  foto: Foto | null;
  acento: string;
};

export const destacados: Destacado[] = [
  {
    platoId: "trilogia-de-ceviche-mixto",
    descripcion: "Pescado y mariscos marinados al limón en tres versiones: tradicional, ají amarillo y rocoto. Con cancha, choclo y camote.",
    foto: { clave: "platos/trilogia-de-ceviche-mixto", alt: "Trilogía de ceviche mixto en fuente circular con cancha, choclo y camote", confirmada: true },
    acento: "#FF6A4D",
  },
  {
    platoId: "chaufa-de-mariscos",
    descripcion: "Arroz a las especias orientales salteado con mariscos y aceite de sésamo.",
    foto: { clave: "platos/chaufa-de-mariscos", alt: "Chaufa de mariscos con wantán frito en plato hondo", confirmada: true },
    acento: "#F2A93B",
  },
  {
    platoId: "lomo-mar-y-tierra",
    descripcion: "Lomo liso a la parrilla con salsa de ostiones, camarones y champiñones, cubierto de huancaína y con papas fritas.",
    foto: { clave: "platos/lomo-mar-y-tierra", alt: "Lomo con camarones, ostiones y champiñones en salsa huancaína sobre papas fritas", confirmada: true },
    acento: "#F5C542",
  },
  {
    platoId: "asado-de-tira-peruano",
    descripcion: "Asado de tira con arroz al cilantro, salsa criolla y papa a la huancaína.",
    foto: { clave: "platos/asado-de-tira-peruano", alt: "Asado de tira con arroz al cilantro, salsa criolla y papa a la huancaína", confirmada: true },
    acento: "#E0603A",
  },
  {
    platoId: "risotto-tres-quesos-con-salteado-de-carne-y-camaron",
    descripcion: "Arroz arbóreo con eneldo y parmesano, cubierto con un salteado de carne y camarones ecuatorianos.",
    foto: { clave: "platos/risotto-tres-quesos", alt: "Risotto con parmesano y salteado de carne con camarones", confirmada: true },
    acento: "#D9A066",
  },
  {
    platoId: "flamenco-en-salsa-de-camarones-o-champinones",
    descripcion: "Enrollado de lomo liso, jamón y queso con camarones en salsa de coral, vino blanco y parmesano, acompañado con arroz.",
    foto: { clave: "platos/flamenco", alt: "Flamenco con camarones, arroz y papas fritas", confirmada: true },
    acento: "#FF8A5C",
  },
];

/** RESERVAS: el formulario arma un mensaje y abre WhatsApp. La reserva se confirma cuando el restaurante responde. */
export const reservas = {
  maxPersonas: 20,
};

/** Fotos de la historia (local, equipo, salón). Vacío = no se muestran en la versión pública. */
export const fotosHistoria: Foto[] = [];

/** GALERÍA (sección Instagram). Fotos propias del restaurante; no es un feed en vivo. */
export const galeria: Foto[] = [
  { clave: "galeria/01", alt: "Plato con causa, ceviche y guiso en salsa, con choclo y cancha", confirmada: true },
  { clave: "galeria/02", alt: "Torre de causa con ceviche, cebolla morada, choclo y camote", confirmada: true },
  { clave: "galeria/03", alt: "Ceviche con chaufa, chicharrón y leche de tigre", confirmada: true },
  { clave: "galeria/04", alt: "Tártaro de salmón con palta en plato negro", confirmada: true },
];
