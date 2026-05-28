import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "EL-SHADDAI - Autel d'Intimité et Intercession",
  description:
    "Groupe de prière et d'intercession. Unis dans un même esprit, nous élevons nos voix vers EL-SHADDAI, le Dieu Tout-Puissant, au nom de Jésus-Christ.",
  keywords: [
    "prière",
    "intercession",
    "EL-SHADDAI",
    "chrétien",
    "Jésus-Christ",
    "groupe de prière",
  ],
};

export const viewport: Viewport = {
  themeColor: "#070707",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="bg-background">
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased`}
      >
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
