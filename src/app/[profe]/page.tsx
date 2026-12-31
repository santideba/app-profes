import Link from "next/link";
import { notFound } from "next/navigation";
import { buscarProfe } from "@/comun/profes";

export default async function PaginaDelProfe({ params }: PageProps<"/[profe]">) {
  const { profe: direccion } = await params;
  const profe = await buscarProfe(direccion);
  if (!profe) notFound();
  return (
    <>
      <header className="cabecera">
        {/* eslint-disable-next-line @next/next/no-img-element -- se genera al vuelo, ya en su tamaño */}
        <img src={`/${profe.direccion}/icono/192`} alt="" width={40} height={40} />
        <strong>{profe.nombreApp}</strong>
      </header>
      <main className="hoja">
        <h1>{profe.frase}</h1>
        <p className="bajada">{profe.presentacion}</p>
        <Link className="boton" href={`/${profe.direccion}/app`}>Entrar a la app</Link>
        <h2>Entrenar con {profe.nombre}</h2>
        <ul className="servicios">
          {profe.servicios.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </main>
    </>
  );
}
