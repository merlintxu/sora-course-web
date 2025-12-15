import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SORA Prompting — Master Course",
  description: "Curso interactivo de prompting para Sora 2, maquetado al estilo UNREALITY.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="font-sans">
        {children}
      </body>
    </html>
  );
}
