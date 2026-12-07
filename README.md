# Roccoto · sitio web

Sitio de **Roccoto** (Roccoto SpA, antes Ají Rocoto), restaurante de cocina peruana en Manuel Rodríguez 781, Copiapó.

Stack: Vite + React + TypeScript + Tailwind CSS. El carrusel usa Embla. El HTML se prerenderiza al compilar, para SEO y para una primera carga rápida. No hay backend, no hay panel de administración y no se usan claves privadas.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm install` | Instala dependencias (una vez). |
| `npm run dev` | Servidor local para editar (http://localhost:5173). Para ver otro idioma: `?idioma=en` o `?idioma=pt`. |
| `npm run imagenes` | Optimiza las fotos de `/fotos` (webp 480/800/1254 px) y actualiza el manifiesto. |
| `npm run build` | Versión **pública** en `dist/`. Oculta todo lo pendiente. |
| `npm run build:borrador` | Vista previa con marcadores amarillos de contenido pendiente (`noindex`). |
| `SITE_URL=https://dominio.cl npm run build` | Igual que `build`, y además genera `canonical`, `hreflang`, `sitemap.xml` y `robots.txt`. |

Para publicar en Netlify: comando de build `npm run build`, carpeta `dist`, y la variable `SITE_URL` cuando el dominio esté definido.

## Idiomas
El sitio se publica en tres páginas: español en `/`, inglés en `/en/` y portugués en `/pt/`. El selector del encabezado (ícono de globo) cambia entre ellas y mantiene la sección en la que estaba la persona.

- **Textos de la interfaz** (botones, formulario, mensajes de WhatsApp): `src/i18n/textos.ts`.
- **Textos del restaurante** (titular, historia, carrusel, descripciones de fotos): `src/content/sitio.ts`, en formato `{ es: "…", en: "…", pt: "…" }`. Si falta una traducción, se muestra el español.
- **Carta traducida**: `src/content/carta.traducciones.ts`, por `id` de plato. Los platos peruanos con nombre propio (ceviche, causa, chaufa…) mantienen su nombre. Cuando el nombre se traduce, la web muestra debajo el nombre original en español. Los precios se muestran igual en todos los idiomas, en pesos chilenos.
- Los mensajes de WhatsApp se escriben en el idioma de la página, pero el plato siempre va con su nombre original en español, para que el equipo lo reconozca.

## Dónde se edita cada cosa

Todo el contenido está en `src/content/`. No hace falta tocar los componentes.

### `src/content/sitio.ts`: datos generales
- **`negocio`**: dirección, WhatsApp, correo, Instagram, carta en línea y `cartaPdf`.
- **`horario`**: hoy es `null`, y el sitio muestra «Consulta nuestro horario por WhatsApp». Ejemplo:
  ```ts
  export const horario = [
    { dias: "Lunes a sábado", horas: "12:30 a 23:00" },
    { dias: "Domingo", horas: "Cerrado" },
  ];
  ```
- **`google`**:
  - `fichaUrl`: hoy abre Google Maps buscando «Ají Rocoto, Manuel Rodríguez 781, Copiapó». Puedes reemplazarlo por el enlace «Compartir» de la ficha.
  - `resenaUrl`: enlace «Pedir reseñas» del Perfil de Empresa de Google. Al completarlo aparece el botón «Dejar una reseña».
  - `resenasAprobadas`: reseñas reales, solo con autorización.
  - Nunca se muestran estrellas ni puntajes inventados.
- **`reservas.maxPersonas`**: tope del selector de personas en el formulario de reservas. El formulario arma el mensaje y abre WhatsApp; la reserva se confirma cuando el restaurante responde.
- **`textos`**: titular, bajada, título del carrusel y párrafos de la historia, en los tres idiomas.
- **`destacados`**: los platos del carrusel «Sabores que tienes que probar».
  - `platoId` debe coincidir con un `id` de `carta.ts`. El nombre y el precio salen de ahí, así que se actualizan solos.
  - `descripcion` es una frase corta, en los tres idiomas.
  - `acento` es el color del resplandor detrás de ese plato.
  - `foto` usa `{ clave: "platos/ceviche", alt: "…", confirmada: true }`.
- **`fotosHistoria`** y **`galeria`**: listas de fotos.

### `src/content/carta.ts`: la carta
Cada plato tiene `id`, `nombre`, `descripcion`, `precio` (número sin puntos: `14900` se muestra como `$14.900`) y, si corresponde, `variantes` (vaso/jarra, con agua/con leche).
- `precio: null` muestra «Consultar precio».
- Para agregar un plato, copia uno existente dentro de su categoría y cambia los datos. Luego agrega su traducción en `carta.traducciones.ts`. Si no la agregas, se muestra en español.
- Para borrar un plato, elimina su bloque `{ … }`.
- No cambies el `id` de un plato que esté en el carrusel.

### Fotos
1. Copia la foto a `fotos/platos/`, `fotos/local/` o la carpeta que corresponda. Usa JPG o PNG, idealmente de 1600 px o más. Para el carrusel, usa proporción **1:1**.
2. Ejecuta `npm run imagenes`.
3. Referénciala en `sitio.ts` por su ruta sin extensión, por ejemplo `"platos/ceviche"`, y marca `confirmada: true`.

Las fotos con `confirmada: false` solo aparecen en la vista previa.

Para el carrusel 3D funcionan mejor las fotos **recortadas con fondo transparente** (PNG o WebP), igual que las actuales, porque el plato "flota" sobre el fondo oscuro.

### Carta en PDF
Copia el archivo a `public/carta-roccoto.pdf` y define `cartaPdf: "carta-roccoto.pdf"` en `sitio.ts`.

## Decisiones de contenido
- La carta se transcribió de https://carta-roccoto-spa.netlify.app/ sin agregar ingredientes, alérgenos ni etiquetas.
- No se publican horarios, delivery, condiciones de reserva, coordenadas, reseñas ni puntuaciones sin confirmar.
- Los botones de WhatsApp abren una **consulta** con un mensaje precargado. Nunca se presentan como pedido o reserva confirmada.
- El JSON-LD (`Restaurant`) solo incluye nombre, razón social, nombre anterior, cocina, dirección, teléfono, correo e Instagram.
- El mapa se carga desde Google Maps solo cuando la persona presiona «Ver mapa aquí». Busca por la dirección, sin coordenadas adivinadas.
