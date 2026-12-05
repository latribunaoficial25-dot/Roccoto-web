// Inserta el HTML renderizado en dist/index.html (SEO y primera carga rápida),
// agrega JSON-LD y, si SITE_URL está definido, canonical + sitemap.xml + robots.txt.
import { readFile, writeFile, rm } from "node:fs/promises";

const raiz = new URL("..", import.meta.url).pathname;
const { render, jsonLd } = await import(`${raiz}dist-ssr/entry-server.js`);
const sitio = process.env.SITE_URL?.replace(/\/$/, "");

let html = await readFile(`${raiz}dist/index.html`, "utf8");
let head = `<script type="application/ld+json">${JSON.stringify(jsonLd(sitio))}</script>`;
if (sitio) {
  head += `\n    <link rel="canonical" href="${sitio}/" />\n    <meta property="og:url" content="${sitio}/" />`;
  html = html.replace('content="./og.jpg"', `content="${sitio}/og.jpg"`);
  const hoy = new Date().toISOString().slice(0, 10);
  await writeFile(`${raiz}dist/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${sitio}/</loc><lastmod>${hoy}</lastmod></url>\n</urlset>\n`);
  await writeFile(`${raiz}dist/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${sitio}/sitemap.xml\n`);
}
if (process.env.VITE_BORRADOR === "1") head += `\n    <meta name="robots" content="noindex, nofollow" />`;

const app = render();
html = html.replace("<!--head-->", () => head).replace("<!--app-->", () => app);
await writeFile(`${raiz}dist/index.html`, html);
await rm(`${raiz}dist-ssr`, { recursive: true, force: true });
console.log(`Prerender listo${sitio ? ` (${sitio})` : " (sin SITE_URL: no se generan sitemap ni robots)"}.`);
