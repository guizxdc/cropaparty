import type { Metadata } from "next";
import { Anton, Manrope } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CROPA FEST — A Festa da Tropa!",
  description:
    "CROPA FEST — 12 de Setembro, Sábado. Ingresso R$15 + bebida da sua preferência. Garanta o seu.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${anton.variable} ${manrope.variable}`}>
      <body className="font-body bg-ink text-bone antialiased">{children}</body>
    </html>
  );
}
