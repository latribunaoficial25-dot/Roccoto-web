// Genera una página HTML por idioma: dist/index.html (español), dist/en/index.html y dist/pt/index.html.
// Inserta el HTML renderizado (SEO y primera carga rápida), los metadatos traducidos y JSON-LD.
// Si SITE_URL está definido, agrega canonical, hreflang, sitemap.xml y robots.txt.
import { mkdir, readFile, writeFile, rm } from "node:fs/promises";

const raiz = new URL("..", import.meta.url).pathname;
const { render, jsonLd, diccionarios, idiomas } = await import(`${raiz}dist-ssr/entry-server.js`);
const sitio = process.env.SITE_URL?.replace(/\/$/, "");
const borrador = process.env.VITE_BORRADOR === "1";
const plantilla = await readFile(`${raiz}dist/index.html`, "utf8");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const urlDe = (i) => `${sitio}/${i.carpeta}`;

for (const i of idiomas) {
  const t = diccionarios[i.id].meta;
  const prefijo = i.carpeta ? "../" : "./";
  let html = plantilla
    .replace(/<html lang="[^"]*">/, `<html lang="${i.locale}">`)
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(t.titulo)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*"/, (_, a) => `${a}${esc(t.descripcion)}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, (_, a) => `${a}${esc(t.titulo)}"`)
    .replace(/(<meta property="og:description" content=")[^"]*"/, (_, a) => `${a}${esc(t.ogDescripcion)}"`)
    .replace(/(<meta property="og:locale" content=")[^"]*"/, (_, a) => `${a}${i.og}"`)
    // Rutas a recursos compartidos desde las subcarpetas /en/ y /pt/.
    .replace(/(href|src|content)="\.\//g, (_, a) => `${a}="${prefijo}`);

  let head = `<script type="application/ld+json">${JSON.stringify(jsonLd(i.id, sitio && urlDe(i), sitio))}</script>`;
  for (const otro of idiomas.filter((o) => o.id !== i.id)) head += `\n    <meta property="og:locale:alternate" content="${otro.og}" />`;
  if (sitio) {
    head += `\n    <link rel="canonical" href="${urlDe(i)}" />\n    <meta property="og:url" content="${urlDe(i)}" />`;
    for (const o of idiomas) head += `\n    <link rel="alternate" hreflang="${o.id}" href="${urlDe(o)}" />`;
    head += `\n    <link rel="alternate" hreflang="x-default" href="${sitio}/" />`;
    html = html.replace(/content="(\.\.?\/)og\.jpg"/, `content="${sitio}/og.jpg"`);
  }
  if (borrador) head += `\n    <meta name="robots" content="noindex, nofollow" />`;

  html = html.replace("<!--head-->", () => head).replace("<!--app-->", () => render(i.id));
  const dir = `${raiz}dist/${i.carpeta}`;
  await mkdir(dir, { recursive: true });
  await writeFile(`${dir}index.html`, html);
}

if (sitio) {
  const hoy = new Date().toISOString().slice(0, 10);
  const alternas = idiomas.map((o) => `    <xhtml:link rel="alternate" hreflang="${o.id}" href="${urlDe(o)}" />`).join("\n");
  const urls = idiomas.map((i) => `  <url>\n    <loc>${urlDe(i)}</loc>\n    <lastmod>${hoy}</lastmod>\n${alternas}\n  </url>`).join("\n");
  await writeFile(
    `${raiz}dist/sitemap.xml`,
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
  );
  await writeFile(`${raiz}dist/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${sitio}/sitemap.xml\n`);
}
await rm(`${raiz}dist-ssr`, { recursive: true, force: true });
console.log(`Prerender listo: ${idiomas.map((i) => `/${i.carpeta}`).join(", ")}${sitio ? ` (${sitio})` : " (sin SITE_URL: no se generan sitemap, hreflang ni robots)"}.`);
