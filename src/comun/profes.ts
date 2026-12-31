import type { Estetica } from "@/funciones/marca/colores";

export type Profe = {
  direccion: string;
  nombreApp: string;
  nombre: string;
  frase: string;
  presentacion: string;
  servicios: string[];
  estetica: Estetica;
};

/**
 * PROVISORIO: dos profes inventados para ver la idea funcionando.
 * Se reemplaza por Supabase; el resto de la app solo conoce `buscarProfe`.
 */
const EJEMPLOS: Profe[] = [
  {
    direccion: "tramo",
    nombreApp: "Tramo",
    nombre: "Nico",
    frase: "Dejá de improvisar en el gimnasio",
    presentacion: "Armo tu rutina, miro lo que registrás y la ajusto. Vos entrenás sabiendo qué toca.",
    servicios: ["Rutina personalizada", "Seguimiento de tus pesos", "Presencial o a distancia"],
    estetica: { color: "#1b4fa8", realce: "#f4b70a", fondo: "claro", letra: "firme", esquinas: "suaves" },
  },
  {
    direccion: "vera",
    nombreApp: "Vera Fuerza",
    nombre: "Vera",
    frase: "Fuerza que entra en tu semana",
    presentacion: "Tres sesiones de 45 minutos, en casa o en el gimnasio, armadas alrededor de tus horarios.",
    servicios: ["Plan según tus horarios", "Videollamada para corregir la técnica", "Chat directo conmigo"],
    estetica: { color: "#ff9479", realce: "#f2c6de", fondo: "oscuro", letra: "amable", esquinas: "redondas" },
  },
];

export async function buscarProfe(direccion: string): Promise<Profe | null> {
  return EJEMPLOS.find((p) => p.direccion === direccion) ?? null;
}

export async function profesDeEjemplo(): Promise<Profe[]> {
  return EJEMPLOS;
}
