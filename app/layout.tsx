import type { Metadata } from "next";
import { Cormorant_Garamond, Cinzel, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-caps",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://divasspa.mx"),
  title: {
    default: "Divas Spa · Faciales y masajes premium en Roma Norte, CDMX",
    template: "%s · Divas Spa",
  },
  description:
    "Faciales especializados, limpiezas profundas y masajes premium en el corazón de la Roma Norte. Atención personalizada con productos profesionales. Agenda por WhatsApp.",
  keywords: [
    "spa Roma Norte",
    "facial CDMX",
    "limpieza facial",
    "masajes Roma Norte",
    "spa CDMX",
    "vagacial",
    "Divas Spa",
  ],
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: "Divas Spa",
    title: "Divas Spa · Faciales y masajes premium en Roma Norte",
    description:
      "Experiencias de skincare y bienestar en Roma Norte, CDMX. 30% OFF en tu primer tratamiento.",
    images: ["/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Divas Spa · Roma Norte",
    description: "Faciales, masajes y experiencias premium en Roma Norte, CDMX.",
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${cormorant.variable} ${cinzel.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
