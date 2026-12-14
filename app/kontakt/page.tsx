import type { Metadata } from "next";
import { Archivo } from "next/font/google";

const font = Archivo({ subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Kontaktirajte arhitektonski biro MEGAPLUS.",
};

// Placeholderi: zameni pravim podacima klijenta
const email = "info@primer.rs";
const telefon = "+381 11 000 0000";
const adresa = "Ulica i broj, 11000 Beograd";

const veza = "underline-offset-4 hover:underline";

export default function Kontakt() {
  return (
    <main
      className={`${font.className} flex min-h-dvh flex-col bg-white px-6 pb-8 text-[#1e367b] lg:px-[4vw]`}
    >
      <section className="flex flex-1 flex-col justify-center py-16">
        <h1 className="text-sm text-neutral-500">Kontakt</h1>
        <a
          href={`mailto:${email}`}
          className="mt-4 w-fit text-[clamp(2rem,8vw,8rem)] leading-none font-light tracking-tight break-all underline-offset-[0.15em] hover:underline"
        >
          {email}
        </a>
      </section>

      <dl className="grid gap-8 border-t border-[#1e367b]/20 pt-8 sm:grid-cols-3">
        <div>
          <dt className="text-sm text-neutral-500">Telefon</dt>
          <dd className="mt-2">
            <a href={`tel:${telefon.replaceAll(" ", "")}`} className={veza}>
              {telefon}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-sm text-neutral-500">Adresa</dt>
          <dd className="mt-2">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(adresa)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={veza}
            >
              {adresa}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-sm text-neutral-500">Radno vreme</dt>
          <dd className="mt-2">Ponedeljak do petak, 9 do 17 h</dd>
        </div>
      </dl>
    </main>
  );
}
