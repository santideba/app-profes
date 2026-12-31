import Link from "next/link";
import { profesDeEjemplo } from "@/comun/profes";
import { urlDeFuentes, variables } from "@/funciones/marca/colores";

export default async function Inicio() {
  const profes = await profesDeEjemplo();
  const propia = profes[0].estetica;
  return (
    <main className="app" style={variables(propia)}>
      <link rel="stylesheet" href={urlDeFuentes(propia)} precedence="default" />
      <div className="hoja">
        <h1>Tu propia app para entrenar a tu gente</h1>
        <p className="bajada">Un solo sistema. Cada profe con su dirección, su logo y sus colores.</p>
        <h2>Dos ejemplos</h2>
        <ul className="ejemplos">
          {profes.map((p) => (
            <li key={p.direccion} style={variables(p.estetica)}>
              <Link href={`/${p.direccion}`}>
                {/* eslint-disable-next-line @next/next/no-img-element -- se genera al vuelo, ya en su tamaño */}
                <img src={`/${p.direccion}/icono/192`} alt="" width={64} height={64} />
                <span><strong>{p.nombreApp}</strong>/{p.direccion}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
