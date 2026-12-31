import type { Sesion } from "./rutina";

/**
 * PROVISORIO: rutinas inventadas, una por profe de ejemplo.
 * Se reemplaza por Supabase, donde la rutina va a ser la del alumno que entró con su cuenta.
 */
const EJEMPLOS: Record<string, Sesion[]> = {
  tramo: [
    {
      dia: "lunes", nombre: "Pecho y tríceps", ejercicios: [
        { nombre: "Press de banca", series: 4, repeticiones: "8", descansoSegundos: 120 },
        { nombre: "Press inclinado con mancuernas", series: 3, repeticiones: "10", descansoSegundos: 90 },
        { nombre: "Fondos en banco", series: 3, repeticiones: "12", descansoSegundos: 60 },
        { nombre: "Tríceps en polea", series: 3, repeticiones: "12 a 15", descansoSegundos: 60 },
      ],
    },
    {
      dia: "martes", nombre: "Piernas", ejercicios: [
        { nombre: "Sentadilla", series: 4, repeticiones: "6", descansoSegundos: 150, nota: "Bajá controlado, sin rebotar." },
        { nombre: "Peso muerto rumano", series: 3, repeticiones: "10", descansoSegundos: 90 },
        { nombre: "Estocadas caminando", series: 3, repeticiones: "12 por pierna", descansoSegundos: 60 },
        { nombre: "Gemelos de pie", series: 4, repeticiones: "15", descansoSegundos: 45 },
      ],
    },
    {
      dia: "jueves", nombre: "Espalda y bíceps", ejercicios: [
        { nombre: "Dominadas", series: 4, repeticiones: "6 a 8", descansoSegundos: 120, nota: "Si no llegás a 6, usá la banda." },
        { nombre: "Remo con barra", series: 4, repeticiones: "8", descansoSegundos: 90 },
        { nombre: "Remo en polea baja", series: 3, repeticiones: "12", descansoSegundos: 60 },
        { nombre: "Curl con mancuernas", series: 3, repeticiones: "10", descansoSegundos: 60 },
        { nombre: "Plancha", series: 3, repeticiones: "40 segundos", descansoSegundos: 45 },
      ],
    },
  ],
  vera: [
    {
      dia: "lunes", nombre: "Cuerpo completo A", ejercicios: [
        { nombre: "Sentadilla con mancuerna", series: 3, repeticiones: "10", descansoSegundos: 60 },
        { nombre: "Flexiones", series: 3, repeticiones: "8 a 10", descansoSegundos: 60, nota: "Con las rodillas apoyadas si hace falta." },
        { nombre: "Remo con mancuerna", series: 3, repeticiones: "12 por lado", descansoSegundos: 60 },
      ],
    },
    {
      dia: "miércoles", nombre: "Cuerpo completo B", ejercicios: [
        { nombre: "Puente de glúteos", series: 3, repeticiones: "15", descansoSegundos: 45 },
        { nombre: "Press de hombros", series: 3, repeticiones: "10", descansoSegundos: 60 },
        { nombre: "Plancha lateral", series: 3, repeticiones: "30 segundos por lado", descansoSegundos: 45 },
      ],
    },
    {
      dia: "viernes", nombre: "Cuerpo completo C", ejercicios: [
        { nombre: "Estocadas", series: 3, repeticiones: "10 por pierna", descansoSegundos: 60 },
        { nombre: "Peso muerto con mancuernas", series: 3, repeticiones: "12", descansoSegundos: 60 },
        { nombre: "Bicho muerto", series: 3, repeticiones: "10 por lado", descansoSegundos: 45, nota: "La espalda siempre pegada al piso." },
      ],
    },
  ],
};

export async function buscarRutina(direccion: string): Promise<Sesion[]> {
  return Object.hasOwn(EJEMPLOS, direccion) ? EJEMPLOS[direccion] : [];
}
