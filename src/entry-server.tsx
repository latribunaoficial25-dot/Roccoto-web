import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { negocio } from "./content/sitio";

export const render = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );

/** Datos estructurados (schema.org) solo con información confirmada. Sin horarios, coordenadas ni puntuaciones. */
export const jsonLd = (urlSitio?: string) => ({
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: negocio.marca,
  legalName: negocio.razonSocial,
  alternateName: negocio.nombreAnterior,
  servesCuisine: "Peruana",
  ...(urlSitio ? { url: urlSitio, image: `${urlSitio}/og.jpg`, hasMenu: `${urlSitio}/#carta` } : {}),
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
