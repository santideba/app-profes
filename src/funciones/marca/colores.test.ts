import assert from "node:assert/strict";
import { test } from "node:test";
import { calcularTema, contraste, FONDOS, type Estetica } from "./colores.ts";

const DIFICILES = ["#1b4fa8", "#ffff00", "#000000", "#ffffff", "#ff0000", "#808080", "#00ff88"];

test("cualquier color que elija un profe se puede leer", () => {
  for (const color of DIFICILES) {
    for (const fondo of Object.keys(FONDOS) as Estetica["fondo"][]) {
      const t = calcularTema({ color, realce: color, fondo, letra: "firme", esquinas: "suaves" });
      const pares = [[t.texto, t.fondo], [t.texto, t.sup], [t.suave, t.fondo], [t.suave, t.sup], [t.acento, t.fondo],
        [t.acento, t.sup], [t.enMarca, t.marca], [t.enRealce, t.realce]];
      for (const [a, b] of pares) assert.ok(contraste(a, b) >= 4.5, `${color} sobre ${fondo}: ${a} en ${b}`);
    }
  }
});

test("un color mal escrito no llega al diseño", () => {
  const mala = { color: "red;}", realce: "#ffffff", fondo: "claro", letra: "firme", esquinas: "suaves" } as const;
  assert.throws(() => calcularTema(mala));
});
