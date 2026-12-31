import { buscarProfe } from "@/comun/profes";
import { calcularTema } from "@/funciones/marca/colores";

/** Lo que lee el celular al anclar la app: cada profe tiene el suyo. */
export async function GET(_: Request, { params }: RouteContext<"/[profe]/manifest.webmanifest">) {
  const profe = await buscarProfe((await params).profe);
  if (!profe) return new Response("No existe", { status: 404 });
  const { fondo } = calcularTema(profe.estetica);
  const raiz = `/${profe.direccion}`;
  const manifiesto = {
    // `id` y `scope` propios: se pueden anclar varias apps y no se mezclan.
    id: `${raiz}/app`, scope: `${raiz}/`, start_url: `${raiz}/app`,
    name: profe.nombreApp, short_name: profe.nombreApp, description: profe.frase,
    lang: "es-AR", display: "standalone", background_color: fondo, theme_color: fondo,
    icons: [192, 512].map((lado) => ({ src: `${raiz}/icono/${lado}`, sizes: `${lado}x${lado}`, type: "image/png" })),
  };
  return new Response(JSON.stringify(manifiesto), { headers: { "Content-Type": "application/manifest+json" } });
}
