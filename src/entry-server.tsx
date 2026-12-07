import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { negocio } from "./content/sitio";
import { ProveedorIdioma, type Idioma } from "./i18n";
import { diccionarios, idiomas } from "./i18n/textos";

export { diccionarios, idiomas };

export const render = (idioma: Idioma) =>
  renderToString(
    <StrictMode>
      <ProveedorIdioma idioma={idioma}>
        <App />
      </ProveedorIdioma>
    </StrictMode>,
  );

/** Datos estructurados (schema.org) solo con información confirmada. Sin horarios, coordenadas ni puntuaciones. */
export const jsonLd = (idioma: Idioma, urlPagina?: string, urlSitio?: string) => ({
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: negocio.marca,
  legalName: negocio.razonSocial,
  alternateName: negocio.nombreAnterior,
  servesCuisine: diccionarios[idioma].meta.cocina,
  inLanguage: idiomas.find((i) => i.id === idioma)!.locale,
  ...(urlPagina && urlSitio ? { url: urlPagina, image: `${urlSitio}/og.jpg`, hasMenu: `${urlPagina}#carta` } : {}),
  address: {
    "@type": "PostalAddress",
    streetAddress: negocio.direccion.calle,
    addressLocality: negocio.direccion.ciudad,
    addressRegion: negocio.direccion.region,
    addressCountry: negocio.direccion.codigoPais,
  },
  telephone: `+${negocio.whatsapp.numero}`,
  email: negocio.email,
  sameAs: [negocio.instagram.url],
});
