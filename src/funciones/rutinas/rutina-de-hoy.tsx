import estilos from "./rutina-de-hoy.module.css";
import { proximaSesion, sesionDe, textoDescanso, type Dia, type Ejercicio, type Sesion } from "./rutina";

export function RutinaDeHoy({ rutina, hoy, nombreProfe }: { rutina: Sesion[]; hoy: Dia; nombreProfe: string }) {
  const sesion = sesionDe(rutina, hoy);
  if (sesion) {
    return (
      <>
        <h1>{sesion.nombre}</h1>
        <p className="bajada">Lo que te toca hoy, {hoy}.</p>
        <ListaDeEjercicios ejercicios={sesion.ejercicios} />
      </>
    );
  }

  const proxima = proximaSesion(rutina, hoy);
  if (!proxima) {
    return (
      <>
        <h1>Todavía no tenés rutina</h1>
        <p className="bajada">Cuando {nombreProfe} la arme, la vas a ver acá.</p>
      </>
    );
  }
  return (
    <>
      <h1>Hoy descansás</h1>
      <p className="bajada">Volvés el {proxima.dia} con esta sesión.</p>
      <h2>{proxima.nombre}</h2>
      <ListaDeEjercicios ejercicios={proxima.ejercicios} />
    </>
  );
}

function ListaDeEjercicios({ ejercicios }: { ejercicios: Ejercicio[] }) {
  return (
    <ol className={estilos.lista}>
      {ejercicios.map((e, i) => (
        <li key={i}>
          <h3>{e.nombre}</h3>
          <p className={estilos.cuanto}>{e.series} series de {e.repeticiones}</p>
          <p className={estilos.detalle}>Descansá {textoDescanso(e.descansoSegundos)} entre series.</p>
          {e.nota && <p className={estilos.detalle}>{e.nota}</p>}
        </li>
      ))}
    </ol>
  );
}
