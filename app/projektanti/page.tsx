import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projektanti",
  description:
    "MEGAPLUS je građevinski arhitektonski projektni biro, osnovan u Beogradu 1991. godine.",
};

type Red = { t: string; bold?: boolean };

// Za fotografiju dodaj: slika: "/tim/ime.jpg"
const tim: { redovi: Red[]; slika?: string }[] = [
  {
    redovi: [
      { t: "Dragan Nikolić d.i.a.", bold: true },
      { t: "br. lic. 300 1674 03" },
      { t: "br. lic. 301 1487 03" },
    ],
    slika: "/images/projektant_3.jpg",
  },
  {
    redovi: [
      { t: "Olivera Nikolić d.i.a.", bold: true },
      { t: "br. lic. 200" },
    ],
    slika: "/images/projektant_2.avif",
  },
  {
    redovi: [
      { t: "Ivan Nikolić d.i.a.", bold: true },
      { t: "br. lic. 300 J053 10" },
      { t: "br. lic. 07 152-458/13" },
    ],
    slika: "/images/projektant_3.jpg",
  },
  {
    redovi: [
      { t: "Jelena Krupež", bold: true },
      { t: "Nikolić d.i.a", bold: true },
      { t: "br. lic. 300 M857 13" },
      { t: "br. lic. 381 1272 14" },
    ],
    slika: "/images/projektant_1.avif",
  },
  {
    redovi: [
      { t: "Jasmina Stevanović", bold: true },
      { t: "d.i.a", bold: true },
      { t: "br. lic. 300 K889 12" },
    ],
    slika: "/images/projektant_2.avif",
  },
  {
    redovi: [
      { t: "Novica Šaković", bold: true },
      { t: "arh. teh.", bold: true },
    ],
    slika: "/images/projektant_3.jpg",
  },
  {
    redovi: [
      { t: "Bojana Novković", bold: true },
      { t: "mast. inž. arh.", bold: true },
    ],
    slika: "/images/projektant_1.avif",
  },
  {
    redovi: [
      { t: "Bojana Despinić", bold: true },
      { t: "mast. inž. arh.", bold: true },
    ],
    slika: "/images/projektant_2.avif",
  },
];

export default function Projektanti() {
  return (
    <main className="bg-white px-6 font-[Arial,Helvetica,sans-serif] text-[#1e367b]">
      <h1 className="sr-only">Projektanti</h1>

      <div className="grid gap-x-[4.8vw] gap-y-12 lg:grid-cols-2">
        {/* Leva polovina: 4 kolone, kao 2 kolone Projekti mreže */}
        <ul className="grid grid-cols-2 content-start gap-4 md:grid-cols-4">
          {tim.map((osoba) => (
            <li key={osoba.redovi[0].t}>
              <div
                className="aspect-[7/10] bg-[#1e367b] bg-cover bg-center"
                style={
                  osoba.slika
                    ? { backgroundImage: `url(${osoba.slika})` }
                    : undefined
                }
              />
              <div className="mt-2 text-sm leading-snug text-neutral-500">
                {osoba.redovi.map((r) => (
                  <p
                    key={r.t}
                    className={
                      r.bold
                        ? "leading-snug font-bold tracking-wide"
                        : "leading-snug tracking-wide"
                    }
                  >
                    {r.t}
                  </p>
                ))}
              </div>
            </li>
          ))}
        </ul>

        {/* Desna polovina: tekst poravnat uz dno, kao u nacrtu */}
        <section className="mb-10 space-y-4 self-end text-sm leading-snug lg:text-justify lg:text-[clamp(0.8rem,1vw,1.25rem)]">
          <p className="leading-snug tracking-wide">
            <strong>MEGAPLUS</strong> je građevinski arhitektonski projektni
            biro, osnovan u Beogradu 1991. godine.
          </p>
          <p className="leading-snug tracking-wide">
            /&#8195; sa više od trideset godina iskustva u oblasti arhitekture,
            klijentima obezbeđujemo kompletnu uslugu na jednom mestu - od
            urbanističke analize i idejnog rešenja do upotrebne dozvole i
            završnog opremanja enterijera
          </p>
          <p className="leading-snug tracking-wide">
            / tim inženera i stalnih saradnika uspešno odgovara na zahteve svih
            faza razvoja objekta, uz dokazanu praksu na više od 220 realizovanih
            projekata u Srbiji i inostranstvu.
          </p>
          <div className="text-left">
            <p className="leading-snug font-bold tracking-wide">/ OSNIVAČ:</p>
            <p>Dragan Nikolić</p>
          </div>
          <div className="text-left">
            <p className="leading-snug tracking-wide">
              <strong>/ ZAPOSLENI</strong>:
            </p>
            <p className="leading-snug tracking-wide">
              Ivan Nikolić, Jelena Krupež Nikolić, Novica Šaković, Jasmina
              Stevanović, Bojana Novković, Bojana Despinić
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
