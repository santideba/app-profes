import { ImageResponse } from "next/og";
import { buscarProfe } from "@/comun/profes";
import { calcularTema } from "@/funciones/marca/colores";

const LADOS = ["180", "192", "512"];

/** Ícono con las iniciales. Cuando el profe suba su logo, se devuelve ese. */
export async function GET(_: Request, { params }: RouteContext<"/[profe]/icono/[lado]">) {
  const { profe: direccion, lado } = await params;
  const profe = await buscarProfe(direccion);
  if (!profe || !LADOS.includes(lado)) return new Response("No existe", { status: 404 });
  const { marca, enMarca } = calcularTema(profe.estetica);
  const px = Number(lado);
  const iniciales = profe.nombreApp.split(/\s+/).slice(0, 2).map((p) => p[0]).join("").toUpperCase();
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center",
      background: marca, color: enMarca, fontSize: px * (iniciales.length > 1 ? 0.46 : 0.6),
    }}>
      {iniciales}
    </div>,
    { width: px, height: px },
  );
}
