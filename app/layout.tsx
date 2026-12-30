import type { Metadata } from "next";
import Header from "@/components/Header";
import { Manrope } from "next/font/google";
import "./globals.css";
import IntroAnimation from "@/components/IntroAnimation";

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "Megaplus",
    template: "%s – Megaplus",
  },
  description: "lorem",
  openGraph: {
    locale: "sl_SI",
    type: "website",
    siteName: "Megaplus",
  },
};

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
        <div className="mx-auto max-w-7xl">
          <Header />
          {children}
        </div>
        {/* <Footer /> */}
      </body>
    </html>
  );
}
