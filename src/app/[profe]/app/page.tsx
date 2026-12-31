import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { buscarProfe } from "@/comun/profes";
import { buscarRutina } from "@/funciones/rutinas/ejemplos";
import { diaEnArgentina } from "@/funciones/rutinas/rutina";
import { RutinaDeHoy } from "@/funciones/rutinas/rutina-de-hoy";

export const metadata: Metadata = { title: "Rutina de hoy" };

export default async function InicioDeLaApp({ params }: PageProps<"/[profe]/app">) {
  const { profe: direccion } = await params;
  const profe = await buscarProfe(direccion);
  if (!profe) notFound();
  // Sin esto Next podría guardar la página y mostrar mañana el "hoy" de ayer.
  await connection();
  const rutina = await buscarRutina(profe.direccion);
  return (
    <main className="hoja">
      <RutinaDeHoy rutina={rutina} hoy={diaEnArgentina(new Date())} nombreProfe={profe.nombre} />
      <section className="tarjeta">
        <h2>Dejala en tu pantalla de inicio</h2>
        <p><strong>iPhone:</strong> tocá Compartir y elegí “Agregar a inicio”.</p>
        <p><strong>Android:</strong> abrí el menú del navegador y elegí “Agregar a la pantalla principal”.</p>
      </section>
    </main>
  );
}
