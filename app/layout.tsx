import type { Metadata } from "next";
import { Sora, Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GrowVet — Ingeniería Comercial Veterinaria",
  description:
    "La empresa que profesionaliza el sistema comercial de las clínicas veterinarias en Latinoamérica.",
  openGraph: {
    title: "GrowVet — Ingeniería Comercial Veterinaria",
    description:
      "La empresa que profesionaliza el sistema comercial de las clínicas veterinarias en Latinoamérica.",
    type: "website",
    locale: "es_CO",
    siteName: "GrowVet",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${sora.variable} ${jakarta.variable} ${plexMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
