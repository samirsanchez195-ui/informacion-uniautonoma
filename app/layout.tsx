import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Business Intelligence Center", description: "Análisis de datos, marketing intelligence y diagnóstico empresarial." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="es"><body>{children}</body></html>; }
