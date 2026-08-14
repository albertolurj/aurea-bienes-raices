import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Manrope,
} from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Áurea Bienes Raíces | Propiedades en Ciudad Victoria",
    template: "%s | Áurea Bienes Raíces",
  },
  description:
    "Casas, departamentos, terrenos y locales comerciales en venta y renta en Ciudad Victoria, Tamaulipas.",
  keywords: [
    "inmobiliaria en Ciudad Victoria",
    "casas en venta",
    "casas en renta",
    "departamentos",
    "terrenos",
    "locales comerciales",
    "bienes raíces",
  ],
  authors: [
    {
      name: "Áurea Bienes Raíces",
    },
  ],
  openGraph: {
    title: "Áurea Bienes Raíces",
    description:
      "Encuentra propiedades seleccionadas para venta y renta en Ciudad Victoria.",
    locale: "es_MX",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${manrope.variable} ${cormorant.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}