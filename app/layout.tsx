import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SkipLink from "@/components/SkipLink";
import Logo from "@/components/Logo";

import { Manrope } from "next/font/google";
import "./globals.css";
import IntroAnimation from "@/components/IntroAnimation";
import Link from "next/link";

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "Arhitekti Počivašek Petranovič",
    template: "%s – Arhitekti Počivašek Petranovič",
  },
  description:
    "Arhitekturni biro iz Ljubljane: hiše, stanovanja, večstanovanjski in javni objekti.",
  openGraph: {
    locale: "sl_SI",
    type: "website",
    siteName: "Arhitekti Počivašek Petranovič",
  },
};

const linkovi = [
  { label: "Početna", href: "/" },
  { label: "Projektanti", href: "/projektanti" },
  { label: "Projekti", href: "/projekti" },
  { label: "Saradnja", href: "/saradnja" },
  { label: "Kontakt", href: "/kontakt" },
];
const link = "underline-offset-8 hover:underline";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sl">
      <body className={`${manrope.variable} font-sans`}>
        {/* <SkipLink /> */}
        <IntroAnimation />
        <Header />
        {children}
        {/* <Footer /> */}
      </body>
    </html>
  );
}
