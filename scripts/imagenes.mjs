// Genera versiones optimizadas (webp) de todas las fotos de /fotos y un manifiesto
// en src/content/imagenes.json. Ejecutar: npm run imagenes
import sharp from "sharp";
import { readdir, mkdir, writeFile } from "node:fs/promises";
import { join, relative, extname } from "node:path";

const RAIZ = new URL("..", import.meta.url).pathname;
const ORIGEN = join(RAIZ, "fotos");
const DESTINO = join(RAIZ, "public/img");
const ANCHOS = [480, 800, 1254];

async function listar(dir) {
  const salida = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) salida.push(...(await listar(p)));
    else if (/\.(jpe?g|png|webp)$/i.test(e.name)) salida.push(p);
  }
  return salida;
}

const manifiesto = {};
for (const archivo of await listar(ORIGEN)) {
  const clave = relative(ORIGEN, archivo).replace(extname(archivo), "").split("\\").join("/");
  if (clave.startsWith("marca/")) continue;
  const img = sharp(archivo).rotate();
  const { width, height } = await img.metadata();
  const anchos = [...new Set(ANCHOS.filter((w) => w < width).concat(Math.min(width, 1600)))].sort((a, b) => a - b);
  const carpeta = join(DESTINO, clave.split("/").slice(0, -1).join("/"));
  await mkdir(carpeta, { recursive: true });
  const fuentes = [];
  for (const w of anchos) {
    const nombre = `${clave}-${w}.webp`;
    await img.clone().resize({ width: w }).webp({ quality: 82, alphaQuality: 90 }).toFile(join(DESTINO, nombre));
    fuentes.push({ src: `img/${nombre}`, w });
  }
  manifiesto[clave] = { ancho: width, alto: height, fuentes };
}

// Logo: recorte circular con transparencia, favicon e imagen para redes.
const logo = join(ORIGEN, "marca/logo.jpg");
const { width: L } = await sharp(logo).metadata();
const mascara = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${L}" height="${L}"><circle cx="${L / 2}" cy="${L / 2}" r="${L * 0.405}"/></svg>`);
const enmascarado = await sharp(logo).ensureAlpha().composite([{ input: mascara, blend: "dest-in" }]).png().toBuffer();
const circulo = await sharp(enmascarado)
  .extract({ left: Math.round(L * 0.09), top: Math.round(L * 0.09), width: Math.round(L * 0.82), height: Math.round(L * 0.82) })
  .png()
  .toBuffer();
await sharp(circulo).resize(320).webp({ quality: 86 }).toFile(join(DESTINO, "logo-320.webp"));
await sharp(circulo).resize(128).webp({ quality: 86 }).toFile(join(DESTINO, "logo-128.webp"));
await sharp(circulo).resize(192).png().toFile(join(RAIZ, "public/favicon.png"));
await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#140b0a" } })
  .composite([{ input: await sharp(logo).resize(560).toBuffer(), left: 320, top: 35 }])
  .jpeg({ quality: 84 })
  .toFile(join(RAIZ, "public/og.jpg"));

await writeFile(join(RAIZ, "src/content/imagenes.json"), JSON.stringify(manifiesto, null, 1));
console.log(`Listo: ${Object.keys(manifiesto).length} fotos procesadas.`);
