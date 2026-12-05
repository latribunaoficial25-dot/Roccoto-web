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
 * CARRUSEL "Sabores que tienes que probar" — selección provisoria y editable.
 * platoId: debe coincidir con un `id` de src/content/carta.ts (de ahí salen nombre y precio).
 * descripcion: breve, basada en la descripción real de la carta.
 * fondo / acento: colores del carrusel para ese plato (fondo oscuro, acento claro legible).
 */
export type Destacado = {
  platoId: string;
  descripcion: string;
  foto: Foto | null;
  fondo: string;
  acento: string;
};

export const destacados: Destacado[] = [
  {
    platoId: "ceviche-de-pescado",
    descripcion: "Filete de pescado marinado al limón, con cancha, choclo y camote.",
    foto: {
      clave: "carta/c01_2",
      alt: "Ceviche de pescado con cebolla morada, choclo y camote",
      confirmada: false,
    },
    fondo: "#16382A",
    acento: "#A6D98A",
  },
  {
    platoId: "trilogia-de-causa",
    descripcion: "Masa de papa al limón en tres versiones: camarones, pollo y pulpo.",
    foto: null,
    fondo: "#4E3207",
    acento: "#F6C45A",
  },
  {
    platoId: "arroz-chaufa-de-pollo",
    descripcion: "Arroz salteado al estilo oriental con trozos de pollo y salsa de soya.",
    foto: {
      clave: "carta/c05_2",
      alt: "Arroz chaufa salteado servido en plato blanco",
      confirmada: false,
    },
    fondo: "#43200E",
    acento: "#F4A866",
  },
  {
    platoId: "anticuchos-dos-palitos",
    descripcion: "Macerados con especias naturales, con papas cocidas y ensalada.",
    foto: null,
    fondo: "#5A1410",
    acento: "#FF9277",
  },
  {
    platoId: "pescado-a-lo-macho",
    descripcion: "Filete frito bañado en salsa de mariscos al vino blanco, con arroz y papas.",
    foto: null,
    fondo: "#3B1A12",
    acento: "#F2B33D",
  },
];

/** Fotos de la historia (local, equipo, salón). Vacío = no se muestran en la versión pública. */
export const fotosHistoria: Foto[] = [];

/**
 * GALERÍA (sección Instagram). Fotos propias; no es un feed en vivo.
 * Las actuales provienen de la carta en línea y esperan confirmación.
 */
export const galeria: Foto[] = [
  { clave: "carta/c03_0", alt: "Plato de mariscos con hilos de papa crocante", confirmada: false },
  { clave: "carta/c02_2", alt: "Ceviche servido en bol con cancha y camote", confirmada: false },
  { clave: "carta/c05_0", alt: "Tallarín salteado con hilos de papa crocante", confirmada: false },
  { clave: "carta/c04_0", alt: "Pescado frito entero con yuca y limón", confirmada: false },
  { clave: "carta/c02_0", alt: "Ceviche mixto con chifles de plátano", confirmada: false },
  { clave: "carta/c06_1", alt: "Tallarines en salsa verde con carne a la parrilla", confirmada: false },
];

/** Fotos de cabecera de cada categoría de la carta (las mismas de la carta en línea actual). */
export const fotosCategorias = {
  usar: true,
  alt: "Fotos de platos de esta categoría",
};
