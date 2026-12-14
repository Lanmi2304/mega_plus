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
      <body
        className={`${manrope.className} + "flex bg-paper text-ink dark:bg-paper-dark dark:text-ink-dark" min-h-dvh flex-col font-sans antialiased`}
      >
        <IntroAnimation />
        {/* <Header /> */}{" "}
        <div className="bg-white px-6 pb-8 text-[#1e367b]">
          <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 py-6 lg:px-[4vw] lg:py-8">
            <Link
              href="/"
              className="flex items-center gap-3 text-xl font-semibold tracking-wide"
            >
              <Logo className="w-14" />
              MEGAPLUS
            </Link>
            <nav aria-label="Glavna navigacija">
              <ul className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
                {linkovi.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={
                        item.href === "/"
                          ? link
                          : `${link} text-neutral-500 hover:text-[#1e367b]`
                      }
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </header>
        </div>
        <main id="content" className="flex-1 px-4 sm:px-8">
          {children}
        </main>
        {/* <Footer /> */}
      </body>
    </html>
  );
}
