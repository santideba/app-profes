import type { Metadata } from "next";
import "./estilos.css";

export const metadata: Metadata = {
  title: "Tu app para entrenar",
  description: "Cada profe de gimnasio con su propia app: su logo, sus colores y sus alumnos.",
};

export default function Raiz({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-AR">
      <body>{children}</body>
    </html>
  );
}
