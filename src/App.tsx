import { Carta } from "./components/Carta";
import { Encabezado, mostrarOpiniones } from "./components/Encabezado";
import { Hero } from "./components/Hero";
import { BarraMovil, Galeria, Historia, Opiniones, Pie, Reservas, Visitanos } from "./components/Secciones";
import { BORRADOR } from "./lib/util";

export default function App() {
  return (
    <>
      {BORRADOR && (
        <p className="bg-maiz px-4 py-2 text-center text-sm font-semibold text-noche-950">
          Vista previa para revisión · los recuadros amarillos marcan contenido pendiente y no aparecen en la versión pública
        </p>
      )}
      <Encabezado />
      <main id="contenido">
        <Hero />
        <Carta />
        <Historia />
        <Reservas />
        {mostrarOpiniones && <Opiniones />}
        <Galeria />
        <Visitanos />
      </main>
      <Pie />
      <BarraMovil />
    </>
  );
}
