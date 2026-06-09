/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
import type { Metadata } from "next";
import { Anton, Archivo, Outfit, Geist_Mono } from "next/font/google";
import { CartProvider } from "@/lib/cart";
import "./globals.css";

// Big impact display — condensed, heavy, athletic (Nike/JD energy).
const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

// Bold grotesque — subheads, UI, buttons, eyebrows.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

// Body — Vitzou's own typeface, keeps us on-brand.
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vitzou-pitch.cxllab.com"),
  title: {
    default: "Vitzou — Vitamin D3 + K2 that actually absorbs",
    template: "%s — Vitzou",
  },
  description:
    "A vegan, liposomal oral spray. 2000 IU vitamin D3 and 75µg K2 (MK-7) per daily dose. No tablets. No fillers. Made in the UK.",
  // Pitch site is private — block all crawling.
  robots: { index: false, follow: false, nocache: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${archivo.variable} ${outfit.variable} ${geistMono.variable}`}
    >
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
