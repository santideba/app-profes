/**
 * La estética de cada app: de pocas elecciones del profe a todo el diseño.
 * El profe elige; el sistema garantiza que siempre se pueda leer.
 */
export const FONDOS = { claro: "Claro", arena: "Arena", oscuro: "Oscuro", color: "Tu color, profundo" } as const;

export const LETRAS = {
  firme: {
    nombre: "Firme", titulos: "'Archivo', sans-serif", cuerpo: "'Instrument Sans', sans-serif", peso: 800, ancho: "115%",
    fuentes: "family=Archivo:wdth,wght@100..125,500..900&family=Instrument+Sans:wght@400..700",
  },
  amable: {
    nombre: "Amable", titulos: "'Bricolage Grotesque', sans-serif", cuerpo: "'Figtree', sans-serif", peso: 700, ancho: "100%",
    fuentes: "family=Bricolage+Grotesque:wght@500..800&family=Figtree:wght@400..700",
  },
  deportiva: {
    nombre: "Deportiva", titulos: "'Barlow Condensed', sans-serif", cuerpo: "'Barlow', sans-serif", peso: 700, ancho: "100%",
    fuentes: "family=Barlow+Condensed:wght@600;700&family=Barlow:wght@400;500;600;700",
  },
} as const;

export const ESQUINAS = { rectas: "2px", suaves: "8px", redondas: "18px" } as const;

export type Estetica = {
  color: string;
  realce: string;
  fondo: keyof typeof FONDOS;
  letra: keyof typeof LETRAS;
  esquinas: keyof typeof ESQUINAS;
};

const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));

export const esColor = (c: string) => /^#[0-9a-f]{6}$/i.test(c);

export function mezclar(a: string, b: string, parteDeB: number): string {
  const otro = rgb(b);
  return "#" + rgb(a).map((x, i) => Math.round(x * (1 - parteDeB) + otro[i] * parteDeB).toString(16).padStart(2, "0")).join("");
}

function luz(c: string): number {
  const [r, g, b] = rgb(c).map((x) => x / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contraste(a: string, b: string): number {
  const [x, y] = [luz(a), luz(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}

/** Acerca `color` a `hacia` hasta que se lea sobre todos los fondos. */
function legible(color: string, fondos: string[], hacia: string, minimo = 4.5): string {
  for (let paso = 0; paso <= 20; paso++) {
    const c = mezclar(color, hacia, paso / 20);
    if (fondos.every((f) => contraste(c, f) >= minimo)) return c;
  }
  return hacia;
}

const textoSobre = (color: string) => (contraste("#ffffff", color) >= 4.5 ? "#ffffff" : "#101216");

function base(c: string, fondo: Estetica["fondo"]) {
  switch (fondo) {
    case "oscuro": return { fondo: mezclar("#101113", c, 0.07), sup: mezclar("#1b1d20", c, 0.09), texto: "#f4f4f2" };
    case "color": return { fondo: mezclar(c, "#0a0a0f", 0.8), sup: mezclar(c, "#0f0f15", 0.68), texto: "#fbf8f6" };
    case "arena": return { fondo: "#f3ede1", sup: "#fffdf8", texto: mezclar("#1d1812", c, 0.1) };
    case "claro": return { fondo: mezclar("#f5f7f9", c, 0.035), sup: "#ffffff", texto: mezclar("#11151c", c, 0.1) };
  }
}

export function calcularTema(e: Estetica) {
  if (!esColor(e.color) || !esColor(e.realce)) throw new Error("Los colores van en formato #rrggbb");
  const { fondo, sup, texto } = base(e.color, e.fondo);
  return {
    fondo, sup, texto,
    linea: mezclar(sup, texto, 0.15),
    borde: legible(mezclar(sup, texto, 0.3), [fondo, sup], texto, 3),
    suave: legible(mezclar(texto, sup, 0.35), [fondo, sup], texto),
    marca: e.color, enMarca: textoSobre(e.color),
    acento: legible(e.color, [fondo, sup], texto),
    realce: e.realce, enRealce: textoSobre(e.realce),
    esquema: luz(fondo) < 0.2 ? "dark" : "light",
  };
}

export function variables(e: Estetica): Record<string, string> {
  const t = calcularTema(e);
  const l = LETRAS[e.letra];
  return {
    "--fondo": t.fondo, "--sup": t.sup, "--texto": t.texto, "--linea": t.linea, "--borde": t.borde,
    "--suave": t.suave, "--marca": t.marca, "--en-marca": t.enMarca, "--acento": t.acento,
    "--realce": t.realce, "--en-realce": t.enRealce, "--radio": ESQUINAS[e.esquinas],
    "--titulos": l.titulos, "--cuerpo": l.cuerpo, "--peso": String(l.peso), "--ancho": l.ancho,
    colorScheme: t.esquema,
  };
}

export const urlDeFuentes = (e: Estetica) =>
  `https://fonts.googleapis.com/css2?${LETRAS[e.letra].fuentes}&display=swap`;
