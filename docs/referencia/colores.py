"""La estética de cada app: de pocas elecciones del profe a todo el diseño.

El profe elige; el sistema garantiza que siempre se pueda leer.
"""
import re

FONDOS = {"claro": "Claro", "arena": "Arena", "oscuro": "Oscuro", "color": "Tu color, profundo"}
LETRAS = {
    "firme": ("Firme", "'Archivo', sans-serif", "'Instrument Sans', sans-serif", 800, "115%",
              "family=Archivo:wdth,wght@100..125,500..900&family=Instrument+Sans:wght@400..700"),
    "amable": ("Amable", "'Bricolage Grotesque', sans-serif", "'Figtree', sans-serif", 700, "100%",
               "family=Bricolage+Grotesque:wght@500..800&family=Figtree:wght@400..700"),
    "deportiva": ("Deportiva", "'Barlow Condensed', sans-serif", "'Barlow', sans-serif", 700, "100%",
                  "family=Barlow+Condensed:wght@600;700&family=Barlow:wght@400;500;600;700"),
    "clasica": ("Clásica", "'Source Serif 4', serif", "'Source Sans 3', sans-serif", 600, "100%",
                "family=Source+Serif+4:wght@500..700&family=Source+Sans+3:wght@400..700"),
}
ESQUINAS = {"rectas": ("Rectas", "2px"), "suaves": ("Suaves", "8px"), "redondas": ("Redondas", "18px")}
INICIAL = {"color": "#1b4fa8", "realce": "#f4b70a", "fondo": "claro", "letra": "firme", "esquinas": "suaves",
           "frase": "", "presentacion": "", "servicios": [], "bienvenida": "", "whatsapp": "", "instagram": ""}


def _rgb(c):
    return tuple(int(c[i:i + 2], 16) for i in (1, 3, 5))


def mezclar(a, b, parte_b):
    return "#" + "".join("{:02x}".format(round(x * (1 - parte_b) + y * parte_b)) for x, y in zip(_rgb(a), _rgb(b)))


def _luz(c):
    v = [x / 255 for x in _rgb(c)]
    v = [x / 12.92 if x <= .03928 else ((x + .055) / 1.055) ** 2.4 for x in v]
    return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]


def contraste(a, b):
    x, y = sorted((_luz(a), _luz(b)), reverse=True)
    return (x + .05) / (y + .05)


def legible(color, fondos, hacia, minimo=4.5):
    for paso in range(21):
        c = mezclar(color, hacia, paso / 20)
        if all(contraste(c, f) >= minimo for f in fondos):
            return c
    return hacia


def sobre(color):
    return "#ffffff" if contraste("#ffffff", color) >= 4.5 else "#101216"


def es_color(c) -> bool:
    return bool(re.fullmatch(r"#[0-9a-fA-F]{6}", c or ""))


def completar(marca) -> dict:
    """Completa lo que falte y descarta cualquier opción que no exista."""
    m = {**INICIAL, **(marca or {})}
    for campo, opciones in (("fondo", FONDOS), ("letra", LETRAS), ("esquinas", ESQUINAS)):
        if m[campo] not in opciones:
            m[campo] = INICIAL[campo]
    for campo in ("color", "realce"):
        m[campo] = m[campo].lower() if es_color(m[campo]) else INICIAL[campo]
    return m


def tema(marca) -> dict:
    m = completar(marca)
    c = m["color"]
    if m["fondo"] == "oscuro":
        fondo, sup, texto = mezclar("#101113", c, .07), mezclar("#1b1d20", c, .09), "#f4f4f2"
    elif m["fondo"] == "color":
        fondo, sup, texto = mezclar(c, "#0a0a0f", .8), mezclar(c, "#0f0f15", .68), "#fbf8f6"
    elif m["fondo"] == "arena":
        fondo, sup, texto = "#f3ede1", "#fffdf8", mezclar("#1d1812", c, .1)
    else:
        fondo, sup, texto = mezclar("#f5f7f9", c, .035), "#ffffff", mezclar("#11151c", c, .1)
    oscuro = _luz(fondo) < .2
    ambos = (fondo, sup)
    peligro = "#f09a90" if oscuro else "#b3261e"
    _, titulos, cuerpo, peso, ancho, _ = LETRAS[m["letra"]]
    return {
        "fondo": fondo, "sup": sup, "sup2": mezclar(sup, texto, .05), "linea": mezclar(sup, texto, .15),
        "borde": legible(mezclar(sup, texto, .3), ambos, texto, 3),
        "texto": texto, "suave": legible(mezclar(texto, sup, .35), ambos, texto),
        "marca": c, "en-marca": sobre(c), "acento": legible(c, ambos, texto),
        "realce": m["realce"], "en-realce": sobre(m["realce"]),
        "peligro": legible(peligro, ambos, texto),
        "radio": ESQUINAS[m["esquinas"]][1], "titulos": titulos, "cuerpo": cuerpo,
        "peso": peso, "ancho": ancho, "esquema": "dark" if oscuro else "light",
    }


def css(marca) -> str:
    return ";".join("--{}:{}".format(k, v) for k, v in tema(marca).items())


def url_letras(marca) -> str:
    return "https://fonts.googleapis.com/css2?" + LETRAS[completar(marca)["letra"]][5] + "&display=swap"
