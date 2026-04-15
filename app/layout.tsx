import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

// Sculptural serif — display, titres, prix
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

// Corps de texte — discret, lisible, pas Inter/Poppins
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
  variable: "--font-dm",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Les Bains d'Athis — Hammam · SPA · Sauna · Bain Glacé",
  description:
    "Centre de bien-être au cœur d'Athis-Mons (91). Rituels authentiques inspirés des traditions orientales.",
  authors: [{ name: "Les Bains d'Athis" }],
  openGraph: {
    title: "Les Bains d'Athis",
    description: "Hammam · SPA · Sauna · Bain Glacé — Athis-Mons",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${cormorant.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col" suppressHydrationWarning>{children}</body>
    </html>
  );
}
