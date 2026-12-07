/**
 * CONTENIDO EDITABLE DEL SITIO
 * Todo lo que el restaurante puede necesitar cambiar está aquí: contacto, enlaces,
 * horario, historia, platos del carrusel, fotos y enlaces de Google.
 *
 * Regla general: si un dato no está confirmado, déjalo en `null`.
 * La versión pública oculta automáticamente lo que esté en `null`;
 * la vista previa ("borrador") lo muestra como marcador pendiente.
 */

import type { Texto } from "../i18n";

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
 * HORARIO — pendiente de confirmar. Ejemplo de formato (con traducción al inglés y portugués):
 * [
 *   { dias: { es: "Lunes a viernes", en: "Monday to Friday", pt: "Segunda a sexta" }, horas: "12:00 – 23:00" },
 *   { dias: { es: "Domingo", en: "Sunday", pt: "Domingo" }, horas: { es: "Cerrado", en: "Closed", pt: "Fechado" } },
 * ]
 */
export const horario: { dias: Texto; horas: Texto }[] | null = null;

/**
 * GOOGLE — pega aquí los enlaces exactos de la ficha de Roccoto en Google Maps.
 * fichaUrl: enlace "Compartir" de la ficha (abre las opiniones).
 * resenaUrl: enlace "Pedir reseñas" desde el Perfil de Empresa de Google.
 * Mientras ambos estén en null, la sección Opiniones no aparece en la versión pública.
 */
export const google = {
  /** Enlace "Compartir" de la ficha de Google, entregado por el restaurante. */
  fichaUrl: "https://share.google/3IjghiITWVJzrRLeh" as string | null,
  resenaUrl: null as string | null,
  /**
   * Reseñas reales copiadas TEXTUALMENTE de Google, entregadas por el restaurante.
   * Se muestran como citas publicadas en Google (no como un feed en vivo). No corregir ni resumir el texto original (es).
   * - texto.es: original tal cual; texto.en / texto.pt: traducción (la web indica que es traducida).
   * - estrellas / puntajes: solo si la reseña real los tiene.
   * - fotos: fotos que subió la persona a Google. confirmada: true solo con permiso de su autor
   *   (mientras sea false, aparecen únicamente en la vista previa).
   */
  resenasAprobadas: [
    {
      texto: {
        es: "Exelente y variadas Comidas Peruanas Lugar ameno para disfrutar un momento en familia con Amigos y Celebrar ocaciones Espaciales!!",
        en: "Excellent and varied Peruvian food. A pleasant place to enjoy a moment with family and friends and to celebrate special occasions!!",
        pt: "Excelentes e variadas comidas peruanas. Lugar agradável para aproveitar um momento em família, com amigos, e celebrar ocasiões especiais!!",
      },
      autor: "jessica rojas",
      fecha: { es: "2026", en: "2026", pt: "2026" },
      estrellas: 5,
      fotos: [
        { clave: "resenas/jessica-rojas-1", alt: { es: "Plato fotografiado por la autora de la reseña", en: "Dish photographed by the reviewer", pt: "Prato fotografado pela autora da avaliação" }, confirmada: false },
        { clave: "resenas/jessica-rojas-2", alt: { es: "Plato fotografiado por la autora de la reseña", en: "Dish photographed by the reviewer", pt: "Prato fotografado pela autora da avaliação" }, confirmada: false },
        { clave: "resenas/jessica-rojas-3", alt: { es: "Chicharrón con papas fritas fotografiado por la autora de la reseña", en: "Chicharrón with French fries photographed by the reviewer", pt: "Chicharrón com batatas fritas fotografado pela autora da avaliação" }, confirmada: false },
      ],
    },
    {
      texto: {
        es: "Muy buen restaurante, la gente muy amable y rápida la atención, yo comí en ceviche de reineta que estaba muy bueno y fresco, a un muy buen precio calidad, recomendable 100%",
        en: "Very good restaurant, the people are very friendly and the service is quick. I had the reineta ceviche, which was very good and fresh, with very good value for money. 100% recommended.",
        pt: "Restaurante muito bom, o pessoal é muito simpático e o atendimento é rápido. Comi o ceviche de reineta, que estava muito bom e fresco, com ótimo custo-benefício. Recomendo 100%.",
      },
      autor: "miguel palomo",
      fecha: "2026",
      estrellas: 5,
      puntajes: { comida: 5, servicio: 5, ambiente: 5 },
      fotos: [
        { clave: "resenas/miguel-palomo-1", alt: { es: "Ceviche fotografiado por el autor de la reseña", en: "Ceviche photographed by the reviewer", pt: "Ceviche fotografado pelo autor da avaliação" }, confirmada: false },
      ],
    },
    {
      texto: {
        es: "Buena atencion de los garzones, hay mesas en interior como en el exterior, los platos son bastante contundentes",
        en: "Good service from the waiters, there are tables both indoors and outdoors, and the dishes are quite hearty.",
        pt: "Bom atendimento dos garçons, há mesas tanto no interior quanto no exterior, e os pratos são bem fartos.",
      },
      autor: "Daniela Nilo",
      fecha: "2026",
      estrellas: 5,
      fotos: [
        { clave: "resenas/daniela-nilo-1", alt: { es: "Plato fotografiado por la autora de la reseña", en: "Dish photographed by the reviewer", pt: "Prato fotografado pela autora da avaliação" }, confirmada: false },
      ],
    },
  ] as {
    texto: Texto;
    autor: string;
    fecha?: Texto;
    /** Calificación general en estrellas, solo si la reseña la muestra. */
    estrellas?: number;
    /** Calificaciones por aspecto (de 1 a 5), tal como aparecen en Google. */
    puntajes?: { comida?: number; servicio?: number; ambiente?: number };
    fotos?: Foto[];
  }[],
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

/**
 * Textos principales en español (es), inglés (en) y portugués (pt).
 * Si falta una traducción, se muestra el texto en español.
 */
export const textos = {
  heroTitulo: { es: "El sabor del Perú,", en: "The taste of Peru,", pt: "O sabor do Peru," } as Texto,
  /** Segunda parte del titular, destacada en dorado. */
  heroTituloDestacado: { es: "aquí en Copiapó", en: "right here in Copiapó", pt: "aqui em Copiapó" } as Texto,
  heroBajada: {
    es: "Descubre nuestros platos y encuentra tu próximo favorito en Roccoto",
    en: "Discover our dishes and find your next favorite at Roccoto",
    pt: "Descubra nossos pratos e encontre seu próximo favorito no Roccoto",
  } as Texto,
  carruselTitulo: { es: "Sabores que tienes que probar", en: "Flavors you have to try", pt: "Sabores que você precisa provar" } as Texto,
  historia: [
    {
      es: "Roccoto, antes conocido como Ají Rocoto, es un restaurante de cocina peruana en Copiapó. Nuestra propuesta reúne preparaciones como el ceviche, el chaufa y las causas, para compartir los sabores del Perú alrededor de la mesa.",
      en: "Roccoto, formerly known as Ají Rocoto, is a Peruvian restaurant in Copiapó. Our menu brings together dishes such as ceviche, chaufa and causas, to share the flavors of Peru around the table.",
      pt: "Roccoto, antes conhecido como Ají Rocoto, é um restaurante de cozinha peruana em Copiapó. Nossa proposta reúne pratos como o ceviche, o chaufa e as causas, para compartilhar os sabores do Peru ao redor da mesa.",
    },
  ] as Texto[],
};

/**
 * FOTOS
 * Cada foto se identifica por su ruta dentro de /fotos sin extensión (p. ej. "platos/ceviche").
 * Después de agregar o cambiar archivos en /fotos, ejecuta `npm run imagenes`.
 * confirmada: el restaurante confirmó que la foto es suya y que corresponde a lo indicado.
 * Las fotos no confirmadas solo aparecen en la vista previa.
 */
export type Foto = { clave: string; alt: Texto; confirmada: boolean };

/**
 * CARRUSEL 3D "Sabores que tienes que probar" — selección provisoria y editable.
 * platoId: debe coincidir con un `id` de src/content/carta.ts (de ahí salen nombre, categoría y precio).
 * descripcion: breve, basada en la descripción real de la carta, en es / en / pt.
 * acento: color del resplandor detrás del plato y de los detalles de ese plato.
 * foto: idealmente PNG/WebP con fondo transparente, cuadrada (1254 px o más), guardada en fotos/platos/.
 */
export type Destacado = {
  platoId: string;
  descripcion: Texto;
  foto: Foto | null;
  acento: string;
};

export const destacados: Destacado[] = [
  {
    platoId: "trilogia-de-ceviche-mixto",
    descripcion: { es: "Pescado y mariscos marinados al limón en tres versiones: tradicional, ají amarillo y rocoto. Con cancha, choclo y camote.", en: "Fish and seafood marinated in lime, three ways: traditional, ají amarillo and rocoto. With cancha (toasted corn), corn and sweet potato.", pt: "Peixe e frutos do mar marinados no limão em três versões: tradicional, ají amarillo e rocoto. Com cancha (milho tostado), milho e batata-doce." },
    foto: { clave: "platos/trilogia-de-ceviche-mixto", alt: { es: "Trilogía de ceviche mixto en fuente circular con cancha, choclo y camote", en: "Mixed ceviche trilogy on a round platter with toasted corn, corn and sweet potato", pt: "Trilogia de ceviche misto em travessa redonda com milho tostado, milho e batata-doce" }, confirmada: true },
    acento: "#FF6A4D",
  },
  {
    platoId: "chaufa-de-mariscos",
    descripcion: { es: "Arroz a las especias orientales salteado con mariscos y aceite de sésamo.", en: "Rice with oriental spices stir-fried with seafood and sesame oil.", pt: "Arroz com especiarias orientais salteado com frutos do mar e óleo de gergelim." },
    foto: { clave: "platos/chaufa-de-mariscos", alt: { es: "Chaufa de mariscos con wantán frito en plato hondo", en: "Seafood chaufa with fried wonton in a deep plate", pt: "Chaufa de frutos do mar com wonton frito em prato fundo" }, confirmada: true },
    acento: "#F2A93B",
  },
  {
    platoId: "lomo-mar-y-tierra",
    descripcion: { es: "Lomo liso a la parrilla con salsa de ostiones, camarones y champiñones, cubierto de huancaína y con papas fritas.", en: "Grilled sirloin with a scallop, shrimp and mushroom sauce, topped with huancaína and served with French fries.", pt: "Contrafilé grelhado com molho de vieiras, camarões e cogumelos, coberto com huancaína e com batatas fritas." },
    foto: { clave: "platos/lomo-mar-y-tierra", alt: { es: "Lomo con camarones, ostiones y champiñones en salsa huancaína sobre papas fritas", en: "Beef with shrimp, scallops and mushrooms in huancaína sauce over French fries", pt: "Carne com camarões, vieiras e cogumelos ao molho huancaína sobre batatas fritas" }, confirmada: true },
    acento: "#F5C542",
  },
  {
    platoId: "asado-de-tira-peruano",
    descripcion: { es: "Asado de tira con arroz al cilantro, salsa criolla y papa a la huancaína.", en: "Beef short ribs with cilantro rice, salsa criolla and papa a la huancaína.", pt: "Costela bovina com arroz ao coentro, salsa criolla e papa a la huancaína." },
    foto: { clave: "platos/asado-de-tira-peruano", alt: { es: "Asado de tira con arroz al cilantro, salsa criolla y papa a la huancaína", en: "Beef short ribs with cilantro rice, salsa criolla and potatoes in huancaína sauce", pt: "Costela bovina com arroz ao coentro, salsa criolla e batatas ao molho huancaína" }, confirmada: true },
    acento: "#E0603A",
  },
  {
    platoId: "risotto-tres-quesos-con-salteado-de-carne-y-camaron",
    descripcion: { es: "Arroz arbóreo con eneldo y parmesano, cubierto con un salteado de carne y camarones ecuatorianos.", en: "Arborio rice with dill and Parmesan, topped with a sauté of beef and Ecuadorian shrimp.", pt: "Arroz arbóreo com endro e parmesão, coberto com um salteado de carne e camarões equatorianos." },
    foto: { clave: "platos/risotto-tres-quesos", alt: { es: "Risotto con parmesano y salteado de carne con camarones", en: "Parmesan risotto with a beef and shrimp sauté", pt: "Risoto com parmesão e salteado de carne com camarões" }, confirmada: true },
    acento: "#D9A066",
  },
  {
    platoId: "flamenco-en-salsa-de-camarones-o-champinones",
    descripcion: { es: "Enrollado de lomo liso, jamón y queso con camarones en salsa de coral, vino blanco y parmesano, acompañado con arroz.", en: "A roll of sirloin, ham and cheese with shrimp in coral sauce, white wine and Parmesan, served with rice.", pt: "Enrolado de contrafilé, presunto e queijo com camarões ao molho coral, vinho branco e parmesão, acompanhado de arroz." },
    foto: { clave: "platos/flamenco", alt: { es: "Flamenco con camarones, arroz y papas fritas", en: "Flamenco with shrimp, rice and French fries", pt: "Flamenco com camarões, arroz e batatas fritas" }, confirmada: true },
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
  { clave: "galeria/01", alt: { es: "Plato con causa, ceviche y guiso en salsa, con choclo y cancha", en: "Plate with causa, ceviche and a stew in sauce, with corn and toasted corn", pt: "Prato com causa, ceviche e ensopado ao molho, com milho e milho tostado" }, confirmada: true },
  { clave: "galeria/02", alt: { es: "Torre de causa con ceviche, cebolla morada, choclo y camote", en: "Causa tower with ceviche, red onion, corn and sweet potato", pt: "Torre de causa com ceviche, cebola roxa, milho e batata-doce" }, confirmada: true },
  { clave: "galeria/03", alt: { es: "Ceviche con chaufa, chicharrón y leche de tigre", en: "Ceviche with chaufa, chicharrón and leche de tigre", pt: "Ceviche com chaufa, chicharrón e leche de tigre" }, confirmada: true },
  { clave: "galeria/04", alt: { es: "Tártaro de salmón con palta en plato negro", en: "Salmon tartare with avocado on a black plate", pt: "Tartare de salmão com abacate em prato preto" }, confirmada: true },
];
