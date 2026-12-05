/**
 * CARTA DE ROCCOTO
 * Extraída fielmente de la carta en línea (carta-roccoto-spa.netlify.app).
 *
 * Cómo editar:
 * - precio: número en pesos sin puntos (12900 se muestra como $12.900).
 *   Usa `precio: null` si el plato se cotiza ("Consultar precio").
 * - variantes: para tamaños u opciones con precio distinto (vaso / jarra, con agua / con leche).
 * - id: no lo cambies si el plato aparece en el carrusel (src/content/sitio.ts lo usa para enlazar).
 * - simple: true muestra el ítem en formato compacto (guarniciones, postres, bebidas).
 * - No agregues ingredientes, alérgenos ni etiquetas que no estén confirmados por el restaurante.
 */

export type Variante = { etiqueta: string; precio: number };

export type Plato = {
  id: string;
  nombre: string;
  descripcion?: string;
  precio?: number | null;
  variantes?: Variante[];
  simple?: boolean;
};

export type Categoria = {
  id: string;
  /** Agrupa varias categorías bajo un mismo encabezado (p. ej. "Platos de fondo"). */
  grupo?: string;
  titulo: string;
  nota?: string;
  items: Plato[];
};

export const notaPrecios =
  "Precios en pesos chilenos (CLP), incluyen IVA. Carta sujeta a cambios sin previo aviso.";

export const carta: Categoria[] =
[
  {
    "id": "entradas-frias",
    "titulo": "Entradas Frías",
    "nota": "Pescados y mariscos",
    "items": [
      {
        "id": "choritos-a-la-chalaca",
        "nombre": "Choritos a la Chalaca",
        "descripcion": "12 unidades. Choros, cebolla, tomate picado, granos de choclo hervido y jugo de limón.",
        "precio": 12900
      },
      {
        "id": "pulpo-al-olivo",
        "nombre": "Pulpo al Olivo",
        "descripcion": "Pulpo en salsa de aceitunas acompañado de galletas.",
        "precio": 20900
      },
      {
        "id": "ceviche-mixto",
        "nombre": "Ceviche Mixto",
        "descripcion": "Cortes de filete de pescado y mariscos (camarón, pulpo, ostiones y calamar) marinados al limón, acompañado con cancha, choclo y camote.",
        "precio": 15900
      },
      {
        "id": "duo-aji-rocoto",
        "nombre": "Dúo Ají Rocoto",
        "descripcion": "Pulpo en salsa de aceitunas acompañado de galletas y papas cocidas con salsa huancaína.",
        "precio": 17900
      },
      {
        "id": "ceviche-de-mariscos",
        "nombre": "Ceviche de Mariscos",
        "descripcion": "Camarón, pulpo, ostiones y calamar marinados al limón, acompañado con cancha, choclo y camote.",
        "precio": 14900
      },
      {
        "id": "trilogia-de-leche-de-tigre",
        "nombre": "Trilogía de Leche de Tigre",
        "descripcion": "Leche de tigre tradicional, en crema de rocoto y en ají amarillo, acompañado de chicharrón de calamar.",
        "precio": 18900
      },
      {
        "id": "ceviche-de-pescado-en-aji-amarillo",
        "nombre": "Ceviche de Pescado en Ají Amarillo",
        "descripcion": "Cortes de filete de pescado marinados al limón y una salsa de ají amarillo, acompañado con cancha, choclo y camote.",
        "precio": 16900
      },
      {
        "id": "amores-del-mar",
        "nombre": "Amores del Mar",
        "descripcion": "Ceviche de mariscos y causa de pulpa de jaiba.",
        "precio": 23900
      },
      {
        "id": "ceviche-de-pescado",
        "nombre": "Ceviche de Pescado",
        "descripcion": "Cortes de filete de pescado marinados al limón, acompañado con cancha, choclo y camote.",
        "precio": 14900
      },
      {
        "id": "ceviche-del-diablo",
        "nombre": "Ceviche del Diablo",
        "descripcion": "Cortes de filete de pescado sazonados y bañados en crema de rocoto y zumo de limón, acompañados con cancha, choclo y camote.",
        "precio": 15900
      },
      {
        "id": "ceviche-de-camaron",
        "nombre": "Ceviche de Camarón",
        "descripcion": "18 unidades de camarones marinados al limón con el toque especial de la casa, acompañados de cancha, choclo y camote.",
        "precio": 23900
      },
      {
        "id": "ceviche-mixto-en-aji-amarillo",
        "nombre": "Ceviche Mixto en Ají Amarillo",
        "descripcion": "Cortes de filete de pescado y mariscos marinados al limón y una salsa de ají amarillo, acompañado con cancha, choclo y camote.",
        "precio": 17900
      },
      {
        "id": "ceviche-de-pescado-y-camaron-a-la-huancaina",
        "nombre": "Ceviche de Pescado y Camarón a la Huancaína",
        "descripcion": "Cortes de filete de pescado y 7 camarones ecuatorianos sazonados con zumo de limón y bañados en crema huancaína, acompañados con cancha, choclo y camote.",
        "precio": 20900
      },
      {
        "id": "ceviche-de-reineta-con-pulpa-de-jaiba",
        "nombre": "Ceviche de Reineta con Pulpa de Jaiba",
        "descripcion": "Clásico ceviche en punto de limón con pulpa de jaiba y cortes de reineta, pinzas de jaiba a nuestro estilo, acompañados con cancha, choclo y camote.",
        "precio": 20900
      },
      {
        "id": "tiradito-a-las-dos-cremas",
        "nombre": "Tiradito a las Dos Cremas",
        "descripcion": "Cortes finos de filete de pescado bañado sobre aliño al limón, crema de ají amarillo y crema de ají rocoto, acompañados con cancha y choclo.",
        "precio": 20900
      },
      {
        "id": "tiradito-tradicional",
        "nombre": "Tiradito Tradicional",
        "descripcion": "Cortes finos de filete de pescado bañado sobre aliño al limón con punto de ají amarillo, acompañado con choclo y cancha.",
        "precio": 17900
      },
      {
        "id": "trilogia-de-ceviche-mixto",
        "nombre": "Trilogía de Ceviche Mixto",
        "descripcion": "Cortes de filete de pescado y mariscos (camarón, pulpo, ostiones y calamar) marinados al limón, crema de ají amarillo, ají rocoto y tradicional, acompañado con cancha, choclo y camote.",
        "precio": 30900
      },
      {
        "id": "trilogia-de-ceviche-de-pescado",
        "nombre": "Trilogía de Ceviche de Pescado",
        "descripcion": "Cortes de filete de pescado marinados al limón con crema de ají amarillo, ají rocoto y tradicional, acompañado con cancha, choclo y camote.",
        "precio": 25900
      },
      {
        "id": "leche-de-tigre",
        "nombre": "Leche de Tigre",
        "descripcion": "El jugo producido por la mezcla de los ingredientes del ceviche peruano; tiene fama de ser un buen reconstituyente o levantamuertos. Viene acompañado de chicharrón de calamar.",
        "precio": 15900
      },
      {
        "id": "leche-de-tigre-de-camaron",
        "nombre": "Leche de Tigre de Camarón",
        "descripcion": "El jugo producido por la mezcla de los ingredientes del ceviche peruano, en versión camarón. Acompañado de chicharrón de calamar.",
        "precio": 18900
      },
      {
        "id": "causa-de-camarones",
        "nombre": "Causa de Camarones",
        "descripcion": "Masa de papas sazonadas con zumo de limón y nuestra crema personal, rellena de camarones ecuatorianos y palta.",
        "precio": 14900
      },
      {
        "id": "causa-de-pulpo",
        "nombre": "Causa de Pulpo",
        "descripcion": "Masa de papas sazonadas con zumo de limón y nuestra crema personal, rellena de pulpo.",
        "precio": 14900
      },
      {
        "id": "causa-acevichada",
        "nombre": "Causa Acevichada",
        "descripcion": "Masa de papas sazonadas con zumo de limón y nuestra crema personal, rellena de pescado con jugo de ceviche.",
        "precio": 17900
      },
      {
        "id": "trilogia-de-causa",
        "nombre": "Trilogía de Causa",
        "descripcion": "Masa de papas sazonadas con zumo de limón y nuestra crema personal, rellena de camarones ecuatorianos, pollo y pulpo.",
        "precio": 20900
      },
      {
        "id": "piqueo-criollo",
        "nombre": "Piqueo Criollo",
        "descripcion": "La familia marina completa: ceviche de pescado, pulpo al olivo y causa de camarones.",
        "precio": 25900
      },
      {
        "id": "ceviche-carretillero",
        "nombre": "Ceviche Carretillero",
        "descripcion": "Ceviche de pescado con chicharrón de calamar.",
        "precio": 20900
      }
    ]
  },
  {
    "id": "entradas-calientes",
    "titulo": "Entradas Calientes",
    "nota": "Pescados, mariscos y pollo",
    "items": [
      {
        "id": "jalea-mixta",
        "nombre": "Jalea Mixta",
        "descripcion": "Crujientes trozos de pescado y mariscos acompañados de salsa criolla y yuca frita.",
        "precio": 23900
      },
      {
        "id": "jalea-mixta-especial",
        "nombre": "Jalea Mixta Especial",
        "descripcion": "Crujientes trozos de pescado, pulpo, langostino, camarones, ostiones, calamar y pinzas de jaiba, acompañados de salsa criolla y yuca frita.",
        "precio": 26900
      },
      {
        "id": "ceviche-frito",
        "nombre": "Ceviche Frito",
        "descripcion": "Crujiente por fuera y jugoso por dentro, servido con una salsa acevichada.",
        "precio": 17900
      },
      {
        "id": "chicharron-de-camarones",
        "nombre": "Chicharrón de Camarones",
        "descripcion": "Crujientes y deliciosos camarones ecuatorianos acompañados con una salsa criolla y yuca frita.",
        "precio": 23900
      },
      {
        "id": "trilogia-de-causa-frita",
        "nombre": "Trilogía de Causa Frita",
        "descripcion": "Masa de papas sazonada con zumo de limón y nuestra crema personal, rellena de camarones ecuatorianos, pollo y pulpo.",
        "precio": 18900
      },
      {
        "id": "ostiones-a-la-parmesana",
        "nombre": "Ostiones a la Parmesana",
        "descripcion": "8 unidades. Delicioso plato marino gratinado con queso parmesano.",
        "precio": 17900
      },
      {
        "id": "causa-acevichada-frita",
        "nombre": "Causa Acevichada Frita",
        "descripcion": "Causa al estilo tradicional al panko, rellena de pescado con jugo de ceviche.",
        "precio": 17900
      },
      {
        "id": "chicharron-de-pescado",
        "nombre": "Chicharrón de Pescado",
        "descripcion": "Crujientes y deliciosos trozos de pescado acompañados con una salsa criolla y yuca frita.",
        "precio": 14900
      },
      {
        "id": "causa-de-camarones-frita",
        "nombre": "Causa de Camarones Frita",
        "descripcion": "Causa al estilo tradicional al panko, rellena de camarones en salsa golf.",
        "precio": 14900
      },
      {
        "id": "causa-de-pulpo-frita",
        "nombre": "Causa de Pulpo Frita",
        "descripcion": "Causa al estilo tradicional al panko, rellena de pulpo en salsa de aceituna.",
        "precio": 14900
      },
      {
        "id": "causa-de-pollo",
        "nombre": "Causa de Pollo",
        "descripcion": "Masa de papas sazonada con zumo de limón, ají amarillo y nuestra crema personal, rellena de pollo y palta.",
        "precio": 10900
      },
      {
        "id": "chicharron-de-pollo",
        "nombre": "Chicharrón de Pollo",
        "descripcion": "Crujientes y deliciosos trozos de pollo acompañados con tártara y papas fritas.",
        "precio": 13900
      },
      {
        "id": "patacones",
        "nombre": "Patacones",
        "descripcion": "Trozos aplanados de plátano verde fritos en aceite caliente.",
        "precio": 7900
      },
      {
        "id": "wantan-frito",
        "nombre": "Wantán Frito",
        "descripcion": "Crujiente masa wantán frita y rellena de pollo, acompañada con salsa tamarindo.",
        "precio": 5900
      }
    ]
  },
  {
    "id": "recomendaciones",
    "titulo": "Recomendaciones de la Casa",
    "items": [
      {
        "id": "lomo-a-lo-pobre-chileno",
        "nombre": "Lomo a lo Pobre Chileno",
        "descripcion": "Lomo a la parrilla acompañado con unas crujientes papas fritas, cebolla y huevo frito.",
        "precio": 20900
      },
      {
        "id": "tacu-tacu-con-lomo-salteado",
        "nombre": "Tacu Tacu con Lomo Salteado",
        "descripcion": "Porotos cocidos con arroz flameado al wok y con jugoso lomo salteado.",
        "precio": 18900
      },
      {
        "id": "tacu-tacu-con-seco-de-carne",
        "nombre": "Tacu Tacu con Seco de Carne",
        "descripcion": "Porotos cocidos con arroz dorado a la sartén y con un delicioso seco de carne.",
        "precio": 18900
      },
      {
        "id": "tacu-tacu-con-salsa-a-lo-macho",
        "nombre": "Tacu Tacu con Salsa a lo Macho",
        "descripcion": "Porotos cocidos con arroz dorado a la sartén con una selección de mariscos en salsa de coral.",
        "precio": 17900
      },
      {
        "id": "lomo-mar-y-tierra",
        "nombre": "Lomo Mar y Tierra",
        "descripcion": "Jugoso lomo liso a la parrilla bañado en una salsa de ostiones, camarones y champiñones cubierta en una salsa huancaína, acompañado de unas crujientes papas fritas.",
        "precio": 20900
      },
      {
        "id": "lomo-de-allysson",
        "nombre": "Lomo de Allysson",
        "descripcion": "Jugoso lomo liso a la parrilla bañado en salsa de camarones (7 unidades) con papas cocidas en finas hierbas al chimichurri.",
        "precio": 19900
      },
      {
        "id": "lomo-arriba-peru",
        "nombre": "Lomo Arriba Perú",
        "descripcion": "Jugoso lomo liso relleno de jamón y queso con salsa de camarones, arroz al cilantro con cerveza negra y papa a la huancaína con salsa criolla.",
        "precio": 19900
      },
      {
        "id": "trio-magico",
        "nombre": "Trío Mágico",
        "descripcion": "Chicharrón de pescado, arroz con mariscos y ceviche de pescado.",
        "precio": 23900
      },
      {
        "id": "entrecot-peruano",
        "nombre": "Entrecot Peruano",
        "descripcion": "Arroz al cilantro, salsa criolla, papa a la huancaína y carne entrecot.",
        "precio": 25900
      },
      {
        "id": "asado-de-tira-peruano",
        "nombre": "Asado de Tira Peruano",
        "descripcion": "Arroz al cilantro, salsa criolla, papa a la huancaína y asado de tira.",
        "precio": 25900
      },
      {
        "id": "entrecot",
        "nombre": "Entrecot",
        "descripcion": "Entrecot con yuca frita y salsa criolla.",
        "precio": 23900
      },
      {
        "id": "seco-de-cordero",
        "nombre": "Seco de Cordero",
        "descripcion": "Acompañamiento a elección: tacu tacu · frijoles con arroz · arroz, yuca y salsa criolla.",
        "precio": null
      },
      {
        "id": "trio-dinamico",
        "nombre": "Trío Dinámico",
        "descripcion": "Papa a la huancaína, lomo salteado, causa de pollo y porción de arroz.",
        "precio": 23900
      },
      {
        "id": "asado-de-tira",
        "nombre": "Asado de Tira",
        "descripcion": "Con yuca frita y salsa criolla.",
        "precio": 23900
      },
      {
        "id": "parrilla-aji-rocoto-personal",
        "nombre": "Parrilla Ají Rocoto (personal)",
        "descripcion": "Dos vianesas, dos chorizos, pechuga de pollo, carne de lomo liso, pulpo, papas salteadas en finas hierbas y ensalada surtida.",
        "precio": 37900
      },
      {
        "id": "parrilla-para-4-personas",
        "nombre": "Parrilla para 4 Personas",
        "descripcion": "Cuatro trozos de lomo liso, cuatro trozos de pechuga de pollo, cuatro vianesas, cuatro chorizos, tres tentáculos de pulpo, acompañado de papa salteada familiar y ensalada surtida familiar.",
        "precio": 74900
      },
      {
        "id": "salmon",
        "nombre": "Salmón",
        "descripcion": "Filete a la plancha con aceite de oliva al chimichurri, acompañado de papas en finas hierbas y ensalada.",
        "precio": 22900
      },
      {
        "id": "combinado",
        "nombre": "Combinado",
        "descripcion": "Ceviche de pescado fresco, papa a la huancaína y fideos rojos con carne en salsa casera. Un equilibrio de sabores clásicos.",
        "precio": 24900
      },
      {
        "id": "fideos-a-lo-ptt",
        "nombre": "Fideos a lo PTT",
        "descripcion": "Tallarines en salsa roja con una selección de mariscos frescos.",
        "precio": 22900
      },
      {
        "id": "fideos-a-lo-ptt-con-salmon",
        "nombre": "Fideos a lo PTT con Salmón",
        "descripcion": "Tallarines en salsa roja con una selección de mariscos frescos, coronados con salmón.",
        "precio": 30900
      },
      {
        "id": "parrilla-mediterranea",
        "nombre": "Parrilla Mediterránea",
        "descripcion": "Cremoso risotto de pulpa de jaiba, acompañado de un salteado mediterráneo de choclo baby, espárragos y aceitunas negras. Se corona con un filete de pescado a elección.",
        "precio": 33900
      },
      {
        "id": "cevichaufa",
        "nombre": "Cevichaufa",
        "descripcion": "Fresco ceviche de pescado servido junto a un arroz chaufa de pescado. Una fusión equilibrada de sabor y frescura en un solo plato.",
        "precio": 23900
      },
      {
        "id": "ronda-marina",
        "nombre": "Ronda Marina",
        "descripcion": "Una selección de sabores del mar: arroz al cilantro con mariscos, chaufa de pescado, causitas de pulpo, ceviche de pescado y jalea mixta. Acompañado de cancha, salsa criolla, camote y salsas de la casa tradicionales.",
        "precio": 75900
      }
    ]
  },
  {
    "id": "fondo-mariscos",
    "grupo": "Platos de fondo",
    "titulo": "Pescados y Mariscos",
    "items": [
      {
        "id": "pescado-a-lo-macho",
        "nombre": "Pescado a lo Macho",
        "descripcion": "Filete de pescado frito, bañado en una salsa mixta de mariscos a base de vino blanco, acompañado de arroz y papas cocidas.",
        "precio": 18900
      },
      {
        "id": "reineta-frita-o-a-la-plancha",
        "nombre": "Reineta Frita o a la Plancha",
        "descripcion": "Con arroz y ensalada, o yuca frita y salsa criolla.",
        "precio": 15900
      },
      {
        "id": "aji-de-camarones",
        "nombre": "Ají de Camarones",
        "descripcion": "Pasta a base de ají amarillo compuesta de 14 camarones ecuatorianos, acompañados con papas cocidas y arroz graneado.",
        "precio": 23900
      },
      {
        "id": "picante-de-mariscos",
        "nombre": "Picante de Mariscos",
        "descripcion": "Fina selección de mariscos en salsa de coral, vino blanco y queso parmesano, acompañado con arroz.",
        "precio": 20900
      },
      {
        "id": "picante-de-ostiones",
        "nombre": "Picante de Ostiones",
        "descripcion": "14 ostiones en salsa de coral, vino blanco y queso parmesano, acompañados con arroz.",
        "precio": 23900
      },
      {
        "id": "arroz-con-mariscos",
        "nombre": "Arroz con Mariscos",
        "descripcion": "Arroz con base de salsa coral con una selección de mariscos, vino blanco y queso parmesano.",
        "precio": 18900
      },
      {
        "id": "reineta-aji-rocoto",
        "nombre": "Reineta Ají Rocoto",
        "descripcion": "Reineta envuelta en camarones, champiñones y queso gratinado en parmesano, acompañada con verduras salteadas en estragón.",
        "precio": 18900
      },
      {
        "id": "lenguado-frito-o-a-la-plancha",
        "nombre": "Lenguado Frito o a la Plancha",
        "descripcion": "Con arroz y ensalada, o yuca y salsa criolla.",
        "precio": null
      },
      {
        "id": "aji-de-ostiones",
        "nombre": "Ají de Ostiones",
        "descripcion": "Pasta a base de ají amarillo compuesta de 14 ostiones, acompañados con papas cocidas y arroz graneado.",
        "precio": 23900
      },
      {
        "id": "picante-de-camarones",
        "nombre": "Picante de Camarones",
        "descripcion": "14 camarones ecuatorianos en salsa de coral, vino blanco y queso parmesano, acompañados con arroz.",
        "precio": 23900
      },
      {
        "id": "sudado-de-pescado",
        "nombre": "Sudado de Pescado",
        "descripcion": "Plato jugoso a base de pescado, tomate y cebolla, acompañado con yuca y arroz.",
        "precio": 18900
      },
      {
        "id": "arroz-con-camarones",
        "nombre": "Arroz con Camarones",
        "descripcion": "Arroz a base de salsa coral con 14 camarones ecuatorianos, vino blanco y queso parmesano.",
        "precio": 23900
      },
      {
        "id": "arroz-al-cilantro-de-mariscos",
        "nombre": "Arroz al Cilantro de Mariscos",
        "descripcion": "Pirámide de arroz a punto de cilantro con una selección de mariscos.",
        "precio": 20900
      },
      {
        "id": "chaufa-de-mariscos",
        "nombre": "Chaufa de Mariscos",
        "descripcion": "Arroz a las especias orientales salteado en mariscos con aceite de sésamo.",
        "precio": 18900
      },
      {
        "id": "risotto-a-la-huancaina-con-camarones-y-lomo-salteado",
        "nombre": "Risotto a la Huancaína con Camarones y Lomo Salteado",
        "descripcion": "Arroz arbóreo cocido con 3 camarones en salsa huancaína, acompañado de un suculento lomo saltado.",
        "precio": 20900
      },
      {
        "id": "risotto-tres-quesos-con-salteado-de-carne-y-camaron",
        "nombre": "Risotto Tres Quesos con Salteado de Carne y Camarón",
        "descripcion": "Arroz arbóreo cocido a su punto con eneldo y parmesano, cubierto con un clásico salteado de carne y camarones ecuatorianos.",
        "precio": 20900
      },
      {
        "id": "chaufa-de-camarones",
        "nombre": "Chaufa de Camarones",
        "descripcion": "Arroz a las especias orientales salteado con 10 camarones ecuatorianos y aceite de sésamo.",
        "precio": 17900
      },
      {
        "id": "tallarin-salteado-de-mariscos",
        "nombre": "Tallarín Salteado de Mariscos",
        "descripcion": "Fina selección de mariscos especialmente aliñados, salteados con spaghetti, cebolla, tomate y salsa de soya.",
        "precio": 14900
      },
      {
        "id": "salteado-de-mariscos",
        "nombre": "Salteado de Mariscos",
        "descripcion": "Fina selección de mariscos especialmente aliñados con cebolla, tomate y salsa de soya, acompañados con arroz y papas fritas.",
        "precio": 14900
      },
      {
        "id": "pulpo-a-la-parrilla",
        "nombre": "Pulpo a la Parrilla",
        "descripcion": "Tiernos tentáculos de pulpo bañados en salsa anticuchera, servidos con papas al chimichurri.",
        "precio": 25900
      }
    ]
  },
  {
    "id": "fondo-carnes",
    "grupo": "Platos de fondo",
    "titulo": "Carnes",
    "items": [
      {
        "id": "lomo-salteado-de-carne",
        "nombre": "Lomo Salteado de Carne",
        "descripcion": "Trozos de carne especialmente aliñados con cebolla, tomate y salsa de soya, acompañados con arroz y papas fritas.",
        "precio": 17900
      },
      {
        "id": "lomo-salteado-de-carne-y-camaron",
        "nombre": "Lomo Salteado de Carne y Camarón",
        "descripcion": "Trozos de carne y 5 camarones ecuatorianos especialmente aliñados con cebolla, tomate y salsa de soya, acompañados con arroz y papas fritas.",
        "precio": 20900
      },
      {
        "id": "tallarin-salteado-de-carne",
        "nombre": "Tallarín Salteado de Carne",
        "descripcion": "Trozos de carne especialmente aliñados, salteados con spaghetti, cebolla, tomate y salsa de soya.",
        "precio": 17900
      },
      {
        "id": "tallarin-salteado-de-carne-y-camaron",
        "nombre": "Tallarín Salteado de Carne y Camarón",
        "descripcion": "Trozos de carne y 5 camarones ecuatorianos especialmente aliñados, salteados con spaghetti, cebolla, tomate y salsa de soya.",
        "precio": 20900
      },
      {
        "id": "chaufa-de-carne",
        "nombre": "Chaufa de Carne",
        "descripcion": "Arroz a las especias orientales, salteado con carne y huevo en aceite de sésamo.",
        "precio": 15900
      },
      {
        "id": "flamenco-en-salsa-de-camarones-o-champinones",
        "nombre": "Flamenco en Salsa de Camarones o Champiñones",
        "descripcion": "Consistente enrollado de lomo liso, jamón y queso con 7 camarones ecuatorianos en salsa de coral, vino blanco y queso parmesano, acompañado con arroz.",
        "precio": 17900
      },
      {
        "id": "chaufa-especial-carne-pollo-y-camaron",
        "nombre": "Chaufa Especial (Carne, Pollo y Camarón)",
        "descripcion": "Arroz a las especias orientales, salteado con carne, pollo, camarón y huevo en aceite de sésamo.",
        "precio": 20900
      },
      {
        "id": "spaghetti-al-pesto-con-lomo-a-la-parrilla",
        "nombre": "Spaghetti al Pesto con Lomo a la Parrilla",
        "descripcion": "Spaghetti con una salsa verde acompañado de un jugoso lomo a la parrilla.",
        "precio": 20900
      },
      {
        "id": "chaufa-mixto-carne-y-pollo",
        "nombre": "Chaufa Mixto (Carne y Pollo)",
        "descripcion": "Arroz a las especias orientales, salteado con carne, pollo y huevo en aceite de sésamo.",
        "precio": 18900
      },
      {
        "id": "anticuchos-dos-palitos",
        "nombre": "Anticuchos Dos Palitos",
        "descripcion": "Macerados con especias naturales, acompañados de papas cocidas y ensalada.",
        "precio": 14900
      },
      {
        "id": "spaghetti-a-la-huancaina-con-lomo-a-la-parrilla",
        "nombre": "Spaghetti a la Huancaína con Lomo a la Parrilla",
        "descripcion": "Spaghetti en salsa huancaína acompañado de un jugoso lomo a la parrilla.",
        "precio": 19900
      },
      {
        "id": "gordon-blue-con-papas-fritas-y-arroz-o-ensalada",
        "nombre": "Gordon Blue con Papas Fritas y Arroz o Ensalada",
        "descripcion": "Consistente lomo liso con una lonja de jamón y queso, empanizados y fritos a altas temperaturas.",
        "precio": 20900
      },
      {
        "id": "filete-de-lomo-liso-apanado",
        "nombre": "Filete de Lomo Liso Apanado",
        "descripcion": "Con arroz y papas fritas.",
        "precio": 20900
      }
    ]
  },
  {
    "id": "fondo-pollo",
    "grupo": "Platos de fondo",
    "titulo": "Pollo",
    "items": [
      {
        "id": "gordon-blue-de-pollo-con-arroz-y-papas-fritas",
        "nombre": "Gordon Blue de Pollo con Arroz y Papas Fritas",
        "descripcion": "Consistente pechuga de pollo con una loncha de jamón y queso, empanizados y fritos a altas temperaturas.",
        "precio": 17900
      },
      {
        "id": "pollo-broaster",
        "nombre": "Pollo Broaster",
        "descripcion": "Crujiente pieza de pollo acompañada con papas fritas, arroz y ensalada.",
        "precio": 16900
      },
      {
        "id": "enrollado-de-pollo-en-salsa-de-maracuya",
        "nombre": "Enrollado de Pollo en Salsa de Maracuyá",
        "descripcion": "Filete de pechuga jugoso enrollado con queso philadelphia y espárragos, en una suculenta salsa de maracuyá. Con papas fritas o ensalada.",
        "precio": 17900
      },
      {
        "id": "suprema-de-pollo",
        "nombre": "Suprema de Pollo",
        "descripcion": "Con papas fritas y arroz.",
        "precio": 15900
      },
      {
        "id": "salteado-de-pollo",
        "nombre": "Salteado de Pollo",
        "descripcion": "Trozos de pollo especialmente aliñados con cebolla, tomate y salsa de soya, acompañados con arroz y papas fritas.",
        "precio": 15900
      },
      {
        "id": "tallarin-salteado-de-pollo",
        "nombre": "Tallarín Salteado de Pollo",
        "descripcion": "Trozos de pollo especialmente aliñados, salteados con spaghetti, cebolla, tomate y salsa de soya.",
        "precio": 14900
      },
      {
        "id": "spaghetti-al-pesto-con-milanesa",
        "nombre": "Spaghetti al Pesto con Milanesa",
        "descripcion": "Spaghetti bañado con crema de espinaca y albahaca, acompañado con una contundente milanesa.",
        "precio": 16900
      },
      {
        "id": "spaghetti-al-pesto-con-pollo-salteado",
        "nombre": "Spaghetti al Pesto con Pollo Salteado",
        "descripcion": "Spaghetti bañado en crema de espinaca y albahaca, acompañado de un suculento pollo salteado.",
        "precio": 17900
      },
      {
        "id": "arroz-chaufa-de-pollo",
        "nombre": "Arroz Chaufa de Pollo",
        "descripcion": "Trozos de pollo salteados con salsa de soya y arroz al mejor estilo oriental.",
        "precio": 14900
      },
      {
        "id": "aji-de-gallina",
        "nombre": "Ají de Gallina",
        "descripcion": "Pechuga deshilachada bañada con salsa de ají amarillo, crema de leche, huevo y aceituna.",
        "precio": 16900
      }
    ]
  },
  {
    "id": "vegetarianas",
    "titulo": "Opciones Vegetarianas",
    "items": [
      {
        "id": "ceviche-vegetariano",
        "nombre": "Ceviche Vegetariano",
        "descripcion": "Champiñones, cebolla morada, zumo de limón, choclo, camote, cancha serrana y lechuga para decorar.",
        "precio": 13900
      },
      {
        "id": "salteado-vegetariano",
        "nombre": "Salteado Vegetariano",
        "descripcion": "Champiñones y verduras cocidas salteadas al wok, acompañado de papas fritas y arroz.",
        "precio": 10900
      },
      {
        "id": "chaufa-vegetariano",
        "nombre": "Chaufa Vegetariano",
        "descripcion": "Arroz, champiñones, morrón, huevo, cebollín y soya.",
        "precio": 13900
      },
      {
        "id": "tacu-tacu-con-salteado-de-verduras",
        "nombre": "Tacu Tacu con Salteado de Verduras",
        "descripcion": "Porotos cocidos con arroz dorado a la sartén y con un delicioso salteado de verduras.",
        "precio": 14900
      }
    ]
  },
  {
    "id": "sopas",
    "titulo": "Sopas",
    "nota": "Pescados y mariscos · Carne · Pollo",
    "items": [
      {
        "id": "chupe-de-camarones",
        "nombre": "Chupe de Camarones",
        "descripcion": "Suculento concentrado de 14 camarones ecuatorianos en vino blanco, leche, queso fresco y papas.",
        "precio": 17900
      },
      {
        "id": "parihuela-especial",
        "nombre": "Parihuela Especial",
        "descripcion": "Fondo de pescado, mistura de mariscos, uñas de jaiba, pulpo, langostinos y vino blanco.",
        "precio": 26900
      },
      {
        "id": "parihuela",
        "nombre": "Parihuela",
        "descripcion": "Fondo de pescado, mistura de mariscos y vino blanco.",
        "precio": 22900
      },
      {
        "id": "aguadito-de-pescado-y-mariscos",
        "nombre": "Aguadito de Pescado y Mariscos",
        "descripcion": "Sustancioso caldo de pescado y mariscos seleccionados, verduras al cilantro y arroz.",
        "precio": 18900
      },
      {
        "id": "sustancia-de-carne",
        "nombre": "Sustancia de Carne",
        "descripcion": "Suculenta sopa de carne con tomate y cabello de ángel, buena para un frío de invierno.",
        "precio": 13900
      },
      {
        "id": "sopa-criolla",
        "nombre": "Sopa Criolla",
        "descripcion": "A base de pasta de tomate, leche evaporada, cabello de ángel y huevo escarchado, acompañada con una tostada.",
        "precio": 14000
      },
      {
        "id": "sopa-a-la-minuta",
        "nombre": "Sopa a la Minuta",
        "descripcion": "Sopa de carne con fideos, tomate, cabello de ángel, leche y un toque personal.",
        "precio": 13900
      },
      {
        "id": "cazuela-de-asado-de-tira",
        "nombre": "Cazuela de Asado de Tira",
        "precio": 13900
      },
      {
        "id": "cazuela-de-lomo-liso",
        "nombre": "Cazuela de Lomo Liso",
        "precio": 16900
      },
      {
        "id": "dieta-de-pollo",
        "nombre": "Dieta de Pollo",
        "descripcion": "Fondo de ave, trozos de pollo, verdura y fideos de cabello de ángel.",
        "precio": 10900
      },
      {
        "id": "caldo-de-gallina",
        "nombre": "Caldo de Gallina",
        "descripcion": "Fondo de gallina con ¼ de gallina, huevo y fideos.",
        "precio": 12900
      }
    ]
  },
  {
    "id": "tequenos-extras",
    "titulo": "Tequeños y Extras",
    "items": [
      {
        "id": "tequeno-de-camaron",
        "nombre": "Tequeño de Camarón",
        "descripcion": "Crujiente masa wantán rellena con camarones, acompañados con salsa guacamole.",
        "precio": 7500
      },
      {
        "id": "tequenos-de-lomo-salteado",
        "nombre": "Tequeños de Lomo Salteado",
        "descripcion": "Crujiente masa wantán rellena con lomo salteado, acompañados con salsa de guacamole o huancaína.",
        "precio": 7500
      },
      {
        "id": "tequenos-de-queso",
        "nombre": "Tequeños de Queso",
        "descripcion": "Crujiente masa wantán rellena con queso, acompañados con salsa guacamole.",
        "precio": 5900
      },
      {
        "id": "chorrillana-chica",
        "nombre": "Chorrillana Chica",
        "descripcion": "Papas fritas, chorizo, vianesa, cebolla asada, carne salteada y huevo frito.",
        "precio": 15900
      },
      {
        "id": "chorrillana-grande",
        "nombre": "Chorrillana Grande",
        "descripcion": "Papas fritas, chorizo, vianesa, cebolla asada, carne salteada y 2 huevos fritos.",
        "precio": 19900
      },
      {
        "id": "salchipapa-chica",
        "nombre": "Salchipapa Chica",
        "descripcion": "Papas fritas y 2 vianesas.",
        "precio": 8500
      },
      {
        "id": "salchipapa-grande",
        "nombre": "Salchipapa Grande",
        "descripcion": "Papas fritas y 4 vianesas.",
        "precio": 10500
      }
    ]
  },
  {
    "id": "ensaladas",
    "titulo": "Ensaladas",
    "items": [
      {
        "id": "ensalada-mix",
        "nombre": "Ensalada Mix",
        "descripcion": "Fresca lechuga, tomate, zanahoria, jamón, pepino y palta.",
        "precio": 9900
      },
      {
        "id": "ensalada-hipocalorica",
        "nombre": "Ensalada Hipocalórica",
        "descripcion": "Verduras cocidas y frescas acompañadas de pollo a la plancha a elección.",
        "precio": 10900
      },
      {
        "id": "palta-reina",
        "nombre": "Palta Reina",
        "descripcion": "Exquisita palta rellena de pollo deshilachado en salsa mayonesa.",
        "precio": 10900
      },
      {
        "id": "ensalada-viernes",
        "nombre": "Ensalada Viernes",
        "descripcion": "Lechuga, repollo, zanahoria, palmitos, espárragos con crutones, quesillo y nuggets de pollo.",
        "precio": 12900
      },
      {
        "id": "ensalada-aji-rocoto",
        "nombre": "Ensalada Ají Rocoto",
        "descripcion": "Fresca lechuga, tomate, palmitos, espárragos y tiras de pechuga de pollo.",
        "precio": 13900
      },
      {
        "id": "ensalada-surtida",
        "nombre": "Ensalada Surtida",
        "descripcion": "Lechuga, tomate y pepino.",
        "precio": 5500
      },
      {
        "id": "ensalada-de-camarones",
        "nombre": "Ensalada de Camarones",
        "descripcion": "Lechuga, tomate y pepinillos acompañados con 10 camarones salteados.",
        "precio": 15900
      },
      {
        "id": "ensalada-de-verduras-cocidas-con-pollo-a-la-plancha",
        "nombre": "Ensalada de Verduras Cocidas con Pollo a la Plancha",
        "descripcion": "Frescas verduras cocidas acompañadas con pollo a la plancha.",
        "precio": 13900
      }
    ]
  },
  {
    "id": "guarniciones",
    "titulo": "Guarniciones",
    "items": [
      {
        "id": "porcion-de-arroz",
        "nombre": "Porción de Arroz",
        "precio": 5000,
        "simple": true
      },
      {
        "id": "papas-fritas-chica",
        "nombre": "Papas Fritas Chica",
        "precio": 7500,
        "simple": true
      },
      {
        "id": "papas-fritas-grandes",
        "nombre": "Papas Fritas Grandes",
        "precio": 9900,
        "simple": true
      },
      {
        "id": "yucas-fritas-con-salsa-huancaina",
        "nombre": "Yucas Fritas con Salsa Huancaína",
        "precio": 9900,
        "simple": true
      },
      {
        "id": "cancha",
        "nombre": "Cancha",
        "precio": 2000,
        "simple": true
      },
      {
        "id": "camote",
        "nombre": "Camote",
        "precio": 3000,
        "simple": true
      },
      {
        "id": "choclo",
        "nombre": "Choclo",
        "precio": 3000,
        "simple": true
      },
      {
        "id": "2-huevos",
        "nombre": "2 Huevos",
        "precio": 3900,
        "simple": true
      },
      {
        "id": "aji-crema",
        "nombre": "Ají Crema",
        "precio": 2900,
        "simple": true
      },
      {
        "id": "mayonesa",
        "nombre": "Mayonesa",
        "precio": 2900,
        "simple": true
      },
      {
        "id": "rocoto",
        "nombre": "Rocoto",
        "precio": 2900,
        "simple": true
      },
      {
        "id": "tartara",
        "nombre": "Tártara",
        "precio": 2900,
        "simple": true
      },
      {
        "id": "golf",
        "nombre": "Golf",
        "precio": 2900,
        "simple": true
      },
      {
        "id": "crema-de-aceitunas",
        "nombre": "Crema de Aceitunas",
        "precio": 2900,
        "simple": true
      },
      {
        "id": "salteado-de-verdura",
        "nombre": "Salteado de Verdura",
        "precio": 8900,
        "simple": true
      },
      {
        "id": "pure",
        "nombre": "Puré",
        "precio": 6900,
        "simple": true
      },
      {
        "id": "porcion-de-queso-parmesano",
        "nombre": "Porción de Queso Parmesano",
        "precio": 3900,
        "simple": true
      },
      {
        "id": "palta-media-palta",
        "nombre": "Palta (media palta)",
        "precio": 2500,
        "simple": true
      },
      {
        "id": "palta-entera",
        "nombre": "Palta Entera",
        "precio": 3900,
        "simple": true
      },
      {
        "id": "salsa-champinon",
        "nombre": "Salsa Champiñón",
        "precio": 9900,
        "simple": true
      }
    ]
  },
  {
    "id": "postres",
    "titulo": "Postres",
    "items": [
      {
        "id": "torta-de-tres-leches",
        "nombre": "Torta de Tres Leches",
        "precio": 7900,
        "simple": true
      },
      {
        "id": "tiramisu",
        "nombre": "Tiramisú",
        "precio": 6500,
        "simple": true
      },
      {
        "id": "mousse-de-maracuya",
        "nombre": "Mousse de Maracuyá",
        "precio": 6500,
        "simple": true
      },
      {
        "id": "torta-3-leches-de-coco",
        "nombre": "Torta 3 Leches de Coco",
        "precio": 7500,
        "simple": true
      },
      {
        "id": "suspiro-limeno",
        "nombre": "Suspiro Limeño",
        "precio": 6500,
        "simple": true
      },
      {
        "id": "crema-volteada",
        "nombre": "Crema Volteada",
        "precio": 6500,
        "simple": true
      },
      {
        "id": "torta-de-chocolate",
        "nombre": "Torta de Chocolate",
        "precio": 7900,
        "simple": true
      },
      {
        "id": "torta-chocomaracuya",
        "nombre": "Torta Chocomaracuyá",
        "precio": 7500,
        "simple": true
      }
    ]
  },
  {
    "id": "jugos",
    "titulo": "Jugos Naturales",
    "items": [
      {
        "id": "frambuesa",
        "nombre": "Frambuesa",
        "variantes": [
          {
            "etiqueta": "Con agua",
            "precio": 4200
          },
          {
            "etiqueta": "Con leche",
            "precio": 4600
          }
        ]
      },
      {
        "id": "frutilla",
        "nombre": "Frutilla",
        "variantes": [
          {
            "etiqueta": "Con agua",
            "precio": 4200
          },
          {
            "etiqueta": "Con leche",
            "precio": 4600
          }
        ]
      },
      {
        "id": "arandano",
        "nombre": "Arándano",
        "variantes": [
          {
            "etiqueta": "Con agua",
            "precio": 4200
          },
          {
            "etiqueta": "Con leche",
            "precio": 4600
          }
        ]
      },
      {
        "id": "mango",
        "nombre": "Mango",
        "variantes": [
          {
            "etiqueta": "Con agua",
            "precio": 4200
          },
          {
            "etiqueta": "Con leche",
            "precio": 4600
          }
        ]
      },
      {
        "id": "pina",
        "nombre": "Piña",
        "variantes": [
          {
            "etiqueta": "Con agua",
            "precio": 4200
          },
          {
            "etiqueta": "Con leche",
            "precio": 4600
          }
        ]
      },
      {
        "id": "maracuya",
        "nombre": "Maracuyá",
        "variantes": [
          {
            "etiqueta": "Con agua",
            "precio": 4200
          },
          {
            "etiqueta": "Con leche",
            "precio": 4600
          }
        ]
      },
      {
        "id": "lucuma",
        "nombre": "Lúcuma",
        "variantes": [
          {
            "etiqueta": "Con agua",
            "precio": 4200
          },
          {
            "etiqueta": "Con leche",
            "precio": 4600
          }
        ]
      },
      {
        "id": "sandia",
        "nombre": "Sandía",
        "variantes": [
          {
            "etiqueta": "Con agua",
            "precio": 4200
          },
          {
            "etiqueta": "Con leche",
            "precio": 4600
          }
        ]
      },
      {
        "id": "naranja",
        "nombre": "Naranja",
        "variantes": [
          {
            "etiqueta": "Con agua",
            "precio": 4200
          },
          {
            "etiqueta": "Con leche",
            "precio": 4600
          }
        ]
      },
      {
        "id": "melon-tuna",
        "nombre": "Melón Tuna",
        "variantes": [
          {
            "etiqueta": "Con agua",
            "precio": 4200
          },
          {
            "etiqueta": "Con leche",
            "precio": 4600
          }
        ]
      },
      {
        "id": "chirimoya",
        "nombre": "Chirimoya",
        "variantes": [
          {
            "etiqueta": "Con agua",
            "precio": 4200
          },
          {
            "etiqueta": "Con leche",
            "precio": 4600
          }
        ]
      },
      {
        "id": "jugo-dos-sabores",
        "nombre": "Jugo Dos Sabores",
        "precio": 5200
      }
    ]
  },
  {
    "id": "refrescantes",
    "titulo": "Refrescantes",
    "items": [
      {
        "id": "limonada",
        "nombre": "Limonada",
        "variantes": [
          {
            "etiqueta": "Vaso",
            "precio": 4200
          },
          {
            "etiqueta": "Jarra",
            "precio": 9900
          }
        ]
      },
      {
        "id": "limonada-jengibre",
        "nombre": "Limonada-Jengibre",
        "variantes": [
          {
            "etiqueta": "Vaso",
            "precio": 4200
          },
          {
            "etiqueta": "Jarra",
            "precio": 10900
          }
        ]
      },
      {
        "id": "limonada-menta",
        "nombre": "Limonada-Menta",
        "variantes": [
          {
            "etiqueta": "Vaso",
            "precio": 4200
          },
          {
            "etiqueta": "Jarra",
            "precio": 10900
          }
        ]
      },
      {
        "id": "limonada-menta-jengibre",
        "nombre": "Limonada-Menta-Jengibre",
        "variantes": [
          {
            "etiqueta": "Vaso",
            "precio": 4200
          },
          {
            "etiqueta": "Jarra",
            "precio": 10900
          }
        ]
      },
      {
        "id": "limonada-sabores",
        "nombre": "Limonada Sabores",
        "variantes": [
          {
            "etiqueta": "Vaso",
            "precio": 5200
          },
          {
            "etiqueta": "Jarra",
            "precio": 11900
          }
        ]
      },
      {
        "id": "chicha-morada",
        "nombre": "Chicha Morada",
        "variantes": [
          {
            "etiqueta": "Vaso",
            "precio": 4800
          },
          {
            "etiqueta": "Jarra",
            "precio": 8900
          }
        ]
      }
    ]
  },
  {
    "id": "bebidas",
    "titulo": "Bebidas y Agua",
    "items": [
      {
        "id": "bebidas-350-cc",
        "nombre": "Bebidas 350 cc",
        "precio": 2500,
        "simple": true
      },
      {
        "id": "inca-kola-peruana-625-cc",
        "nombre": "Inca Kola (peruana) 625 cc",
        "precio": 3800,
        "simple": true
      },
      {
        "id": "agua-mineral",
        "nombre": "Agua Mineral",
        "precio": 2500,
        "simple": true
      }
    ]
  }
];
