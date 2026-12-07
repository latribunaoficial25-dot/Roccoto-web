import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { ProveedorIdioma, type Idioma } from "./i18n";
import "./index.css";

// El idioma viene en <html lang> de cada página (/, /en/, /pt/). En desarrollo se puede probar con ?idioma=en.
const pedido = new URLSearchParams(location.search).get("idioma") ?? document.documentElement.lang;
const idioma: Idioma = pedido.startsWith("en") ? "en" : pedido.startsWith("pt") ? "pt" : "es";

const raiz = document.getElementById("root")!;
const app = (
  <StrictMode>
    <ProveedorIdioma idioma={idioma}>
      <App />
    </ProveedorIdioma>
  </StrictMode>
);
// En producción el HTML viene prerenderizado; en desarrollo se monta desde cero.
if (raiz.firstElementChild) hydrateRoot(raiz, app);
else createRoot(raiz).render(app);
