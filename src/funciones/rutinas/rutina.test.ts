import assert from "node:assert/strict";
import { test } from "node:test";
import { diaEnArgentina, proximaSesion, sesionDe, textoDescanso, type Dia, type Sesion } from "./rutina.ts";

const sesion = (dia: Dia): Sesion => ({ dia, nombre: `Sesión del ${dia}`, ejercicios: [] });
const RUTINA = [sesion("lunes"), sesion("jueves")];

test("a la noche sigue siendo hoy en Argentina, aunque en el servidor ya sea mañana", () => {
  assert.equal(diaEnArgentina(new Date("2027-01-05T02:59:00Z")), "lunes");
  assert.equal(diaEnArgentina(new Date("2027-01-05T03:00:00Z")), "martes");
});

test("reconoce los siete días, con sus acentos", () => {
  const dias = [3, 4, 5, 6, 7, 8, 9].map((d) => diaEnArgentina(new Date(Date.UTC(2027, 0, d, 15))));
  assert.deepEqual(dias, ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"]);
});

test("muestra la sesión del día, y ninguna si toca descansar", () => {
  assert.equal(sesionDe(RUTINA, "jueves")?.dia, "jueves");
  assert.equal(sesionDe(RUTINA, "martes"), null);
});

test("la próxima sesión da la vuelta a la semana", () => {
  assert.equal(proximaSesion(RUTINA, "martes")?.dia, "jueves");
  assert.equal(proximaSesion(RUTINA, "viernes")?.dia, "lunes");
  assert.equal(proximaSesion([sesion("lunes")], "lunes")?.dia, "lunes");
  assert.equal(proximaSesion([], "lunes"), null);
});

test("el descanso se lee en minutos y segundos", () => {
  assert.deepEqual([45, 60, 90, 120].map(textoDescanso), ["45 s", "1 min", "1 min 30 s", "2 min"]);
});
