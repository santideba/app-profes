import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { buscarProfe } from "@/comun/profes";
import { calcularTema, urlDeFuentes, variables } from "@/funciones/marca/colores";

export async function generateMetadata({ params }: LayoutProps<"/[profe]">): Promise<Metadata> {
  const { profe: direccion } = await params;
  const profe = await buscarProfe(direccion);
  if (!profe) return {};
  const raiz = `/${profe.direccion}`;
  return {
    title: { default: profe.nombreApp, template: `%s · ${profe.nombreApp}` },
    description: profe.frase,
    manifest: `${raiz}/manifest.webmanifest`,
    icons: { icon: `${raiz}/icono/192`, apple: `${raiz}/icono/180` },
    appleWebApp: { title: profe.nombreApp, statusBarStyle: "default" },
  };
}

export async function generateViewport({ params }: LayoutProps<"/[profe]">): Promise<Viewport> {
  const { profe: direccion } = await params;
  const profe = await buscarProfe(direccion);
  return profe ? { themeColor: calcularTema(profe.estetica).fondo } : {};
}

export default async function AppDelProfe({ params, children }: LayoutProps<"/[profe]">) {
  const { profe: direccion } = await params;
  const profe = await buscarProfe(direccion);
  if (!profe) notFound();
  return (
    <div className="app" style={variables(profe.estetica)}>
      <link rel="stylesheet" href={urlDeFuentes(profe.estetica)} precedence="default" />
      {children}
    </div>
  );
}
