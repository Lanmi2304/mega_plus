import type { Metadata } from "next";
import Link from "next/link";
import { Archivo } from "next/font/google";

const font = Archivo({ subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  title: "Projektanti",
  description:
    "MEGAPLUS je građevinski arhitektonski projektni biro, osnovan u Beogradu 1991. godine.",
};

// Za fotografiju dodaj: slika: "/tim/ime.jpg"
const tim: { ime: string; detalji: string[]; slika?: string }[] = [
  {
    ime: "Dragan Nikolić d.i.a.",
    slika: "/images/projektant_3.jpg",
    detalji: ["br. lic. 300 1674 03", "br. lic. 301 1487 03"],
  },
  {
    ime: "Olivera Nikolić d.i.a.",
    slika: "/images/projektant_2.avif",
    detalji: ["br. lic. 200"],
  },
  {
    ime: "Ivan Nikolić d.i.a.",
    slika: "/images/projektant_3.jpg",
    detalji: ["br. lic. 300 J053 10", "br. lic. 07 152-458/13"],
  },
  {
    ime: "Jelena Krupež Nikolić d.i.a",
    slika: "/images/projektant_2.avif",
    detalji: ["br. lic. 300 M857 13", "br. lic. 381 1272 14"],
  },
  {
    ime: "Jasmina Stevanović d.i.a",
    slika: "/images/projektant_1.avif",
    detalji: ["br. lic. 300 K889 12"],
  },
  {
    ime: "Novica Šaković",
    slika: "/images/projektant_3.jpg",
    detalji: ["arh. teh."],
  },
  {
    ime: "Bojana Novković",
    slika: "/images/projektant_2.avif",
    detalji: ["mast. inž. arh."],
  },
  {
    ime: "Bojana Despinić",
    slika: "/images/projektant_1.avif",
    detalji: ["mast. inž. arh."],
  },
];

const linkovi = [
  { label: "Početna", href: "/" },
  { label: "Projektanti", href: "/projektanti" },
  { label: "Projekti", href: "/projekti" },
  { label: "Saradnja", href: "/saradnja" },
  { label: "Kontakt", href: "/kontakt" },
];

// Odsečen ugao pod istim nagibom kao linije u logu
const rez = "[clip-path:polygon(22%_0,100%_0,100%_100%,0_100%,0_30%)]";

export default function Projektanti() {
  return (
    <main
      className={`${font.className} min-h-dvh bg-white px-6 pb-20 text-[#1e367b] lg:px-[4vw]`}
    >
      <section className="py-16 lg:py-28">
        <h1 className="max-w-5xl text-[clamp(2rem,4.2vw,4.5rem)] leading-[1.12] font-light tracking-tight">
          MEGAPLUS je građevinski arhitektonski projektni biro, osnovan u
          Beogradu 1991. godine.
        </h1>
        <div className="mt-12 grid gap-8 leading-relaxed text-neutral-600 md:grid-cols-2 lg:ml-auto lg:w-2/3">
          <p>
            / sa više od trideset godina iskustva u oblasti arhitekture,
            klijentima obezbeđujemo kompletnu uslugu na jednom mestu - od
            urbanističke analize i idejnog rešenja do upotrebne dozvole i
            završnog opremanja enterijera
          </p>
          <p>
            / tim inženera i stalnih saradnika uspešno odgovara na zahteve svih
            faza razvoja objekta, uz dokazanu praksu na više od 220 realizovanih
            projekata u Srbiji i inostranstvu.
          </p>
        </div>
      </section>

      <ul
        aria-label="Tim"
        className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-6"
      >
        {tim.map((osoba) => (
          <li key={osoba.ime} className="group">
            <div
              className={`${rez} aspect-[4/5] bg-[#c5cce0] bg-cover bg-center grayscale transition duration-500 group-hover:grayscale-0`}
              style={
                osoba.slika
                  ? { backgroundImage: `url(${osoba.slika})` }
                  : undefined
              }
            />
            <h2 className="mt-4 text-lg leading-snug">{osoba.ime}</h2>
            <div className="mt-1 text-sm text-neutral-500">
              {osoba.detalji.map((d) => (
                <p key={d}>{d}</p>
              ))}
            </div>
          </li>
        ))}
      </ul>

      <section className="mt-24 grid gap-8 border-t border-[#1e367b]/20 pt-8 md:grid-cols-[1fr_3fr]">
        <div>
          <h2 className="text-sm text-neutral-500">/ Osnivač</h2>
          <p className="mt-2">Dragan Nikolić</p>
        </div>
        <div>
          <h2 className="text-sm text-neutral-500">/ Zaposleni</h2>
          <p className="mt-2 max-w-2xl leading-relaxed">
            Ivan Nikolić, Jelena Krupež Nikolić, Novica Šaković, Jasmina
            Stevanović, Bojana Novković, Bojana Despinić
          </p>
        </div>
      </section>
    </main>
  );
}
