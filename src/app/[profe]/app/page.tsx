import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buscarProfe } from "@/comun/profes";

export const metadata: Metadata = { title: "Inicio" };

export default async function InicioDeLaApp({ params }: PageProps<"/[profe]/app">) {
  const { profe: direccion } = await params;
  const profe = await buscarProfe(direccion);
  if (!profe) notFound();
  return (
    <main className="hoja">
      <h1>{profe.nombreApp}</h1>
      <p className="bajada">Acá van a estar tu rutina de hoy y el chat con {profe.nombre}. Todavía lo estamos construyendo.</p>
      <section className="tarjeta">
        <h2>Dejala en tu pantalla de inicio</h2>
        <p><strong>iPhone:</strong> tocá Compartir y elegí “Agregar a inicio”.</p>
        <p><strong>Android:</strong> abrí el menú del navegador y elegí “Agregar a la pantalla principal”.</p>
      </section>
    </main>
  );
}
