import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SkipLink from "@/components/SkipLink";
import "./globals.css";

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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sl">
      <body className="flex min-h-dvh flex-col bg-paper font-sans text-ink antialiased dark:bg-paper-dark dark:text-ink-dark">
        <SkipLink />
        <Header />
        <main id="content" className="flex-1 px-4 sm:px-8 ">
          {children}
        </main>

        {/* <Footer /> */}
      </body>
    </html>
  );
}
