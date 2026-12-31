export const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"] as const;

export type Dia = (typeof DIAS)[number];

export type Ejercicio = {
  nombre: string;
  series: number;
  /** Texto y no número: también puede ser "8 a 10" o "30 segundos". */
  repeticiones: string;
  descansoSegundos: number;
  nota?: string;
};

export type Sesion = { dia: Dia; nombre: string; ejercicios: Ejercicio[] };

/** El servidor corre en otro huso: sin esto, a las 21 el alumno ya vería la rutina de mañana. */
export function diaEnArgentina(ahora: Date): Dia {
  const nombre = new Intl.DateTimeFormat("es-AR", { weekday: "long", timeZone: "America/Argentina/Buenos_Aires" }).format(ahora);
  const dia = DIAS.find((d) => d === nombre);
  if (!dia) throw new Error(`Día desconocido: ${nombre}`);
  return dia;
}

export function sesionDe(rutina: Sesion[], dia: Dia): Sesion | null {
  return rutina.find((s) => s.dia === dia) ?? null;
}

/** La primera sesión después de `dia`. Si entrena una sola vez por semana, es la misma. */
export function proximaSesion(rutina: Sesion[], dia: Dia): Sesion | null {
  const desde = DIAS.indexOf(dia);
  for (let pasos = 1; pasos <= 7; pasos++) {
    const sesion = sesionDe(rutina, DIAS[(desde + pasos) % 7]);
    if (sesion) return sesion;
  }
  return null;
}

export function textoDescanso(segundos: number): string {
  const minutos = Math.floor(segundos / 60);
  const resto = segundos % 60;
  if (minutos === 0) return `${resto} s`;
  return resto === 0 ? `${minutos} min` : `${minutos} min ${resto} s`;
}
