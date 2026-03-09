/**
 * Root Layout — BATUTA AI Web.
 *
 * Business context: Global layout with dark theme, Inter + JetBrains Mono fonts,
 * and metadata for SEO. All pages inherit this layout.
 */

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BATUTA AI — La IA que construye contigo",
  description:
    "Plataforma web donde te conectas con agentes AI personalizados. Persistent agents, multi-channel, skill marketplace.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body>{children}</body>
    </html>
  );
}
