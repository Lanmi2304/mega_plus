import type { Metadata } from "next";
import AwardsList, { type AwardYear } from "@/components/AwardsList";
import ContactBlock from "@/components/ContactBlock";
import PageTitle from "@/components/PageTitle";
import ImageComponent from "@/components/ImageComponent";
import Prose from "@/components/Prose";
import Section from "@/components/Section";
import TeamList from "@/components/TeamList";

export const metadata: Metadata = {
  title: "Info",
  description: "O biroju, ekipa, nagrade in razstave, kontakt.",
};

const TEAM = [
  "Davorin Počivašek",
  "Urban Petranovič",
  "Astrid Magajna",
  "Jernej Borko",
  "Dan Mrevlje",
  "Zala Vučko",
  "Nikolaj Srdić Kranjc",
  "Ana Marija Snoj",
  "Eva Petruna",
];

const AWARDS: AwardYear[] = [
  [
    "2016",
    ["1. nagrada na javnem natečaju za Dom zaščite in reševanja v Trzinu"],
  ],
  [
    "2017",
    ["1. nagrada na javnem natečaju za Zavod za prestajanje kazni Ljubljana"],
  ],
  [
    "2018",
    [
      "3. nagrada na javnem natečaju Stanovanjska soseska Jesihov štradon",
      "Zlata plaketa Nove Univerze",
    ],
  ],
  ["2019", ["1. nagrada za interier Arhihome"]],
  [
    "2020",
    [
      "Priznanje na javnem natečaju za revitalizacijo Stare steklarske in Vrazovega trga s pripadajočimi ulicami na Ptuju",
      "1. nagrada na javnem natečaju za Stanovanjsko poslovni objekt NT6 v Novem mestu",
    ],
  ],
  [
    "2021",
    [
      "Balkanski arhitekturni bienale 2021, Beograd – razstava, Dom zaščite in reševanja Trzin",
      "2. nagrada na javnem natečaju za Novo sodno stavbo v Ljubljani",
    ],
  ],
  [
    "2022",
    [
      "Razstava in publikacija »Nove prakse, nova orodja«, Galerija Škuc, Ljubljana",
      "Zvišano priznanje na javnem natečaju za Večstanovanjski objekt Dvořakova v Mariboru",
      "Pop-up razstava in predavanje, ANCB The Aedes Metropolitan Laboratory, Berlin",
      "Pop-up razstava in predavanje, TU Wien, Dunaj",
      "Razstava »Nove prakse, nova orodja«, Fakulteta za arhitekturo in gradbeništvo v Mariboru",
      "Nagrada Interier leta, Mesec oblikovanja 2022",
      "Predavanje na konferenci Dnevi Orisa 2022, Zagreb",
    ],
  ],
  [
    "2023",
    [
      "Predavanje na konferenci BIG arhitektura, Ljubljana",
      "Predavanje »From the sunny side of the Alps«, Mome Institute for Architecture, Budimpešta",
    ],
  ],
  [
    "2025",
    [
      "1. nagrada na javnem mednarodnem natečaju za Centralno univerzitetno knjižnico v Podgorici, Črna gora",
    ],
  ],
];

export default function Info() {
  return (
    <div className="mx-auto mt-40 max-w-7xl">
      <PageTitle>Kontakt</PageTitle>
      <ContactBlock />

      <Section title="O Nama" className="flex w-full flex-col items-end">
        <Prose
          paragraphs={[
            "Za vsak projekt na novo umerimo dejavnike, prioritete in kriterije kvalitetnega bivanja. Vsaka arhitektura je neponovljiva, »custom-made«: analiziramo lokalno okolje, uokvirjamo razglede, upoštevamo lokalno tradicijo stavbarstva in ohranjamo silhueto pokrajine.",
            "Pri javnih zgradbah se mora kontekstualnost prepletati z reprezentacijo zgradbe. Funkcija stavbe mora biti posamezniku takoj prepoznavna.",
            "Intenzivno se ukvarjamo z videzom strukture, ki jo določa konstrukcija. Mnogi projekti so stereotomski: težki, mirni in stalni, a z elementom presenečenja, kot je barvni pigment v betonu ali obdelava površine. V iskanju jasnosti in avtonomije ustvarjamo prostore, ki so sodobni in bodo ostali sodobni.",
          ]}
        />
      </Section>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-40">
        <ImageComponent
          src="/images/arch1.jpeg"
          label="Fotografija biroja"
          ratio="4 / 5"
        />
        <ImageComponent
          src="/images/arch2.webp"
          label="Davorin Počivašek in Urban Petranovič"
          ratio="4 / 3"
        />
      </div>

      <Section
        title="Ustanovitelja"
        className="flex w-full flex-col items-end lg:mt-40"
      >
        <Prose
          paragraphs={[
            "Davorin Počivašek je diplomiral na Fakulteti za arhitekturo v Ljubljani leta 2003. Kratek čas je sodeloval v Ateljeju Jurija Kobeta, od leta 2004 pa kot vodja projektov v biroju Bevk Perović arhitekti. Leta 2010 je ustanovil lasten biro. Eden od njegovih projektov je Hiša Mraz v Celju, ki je bila večkrat objavljena. Leta 2016 je s sodelavci prejel 1. nagrado na natečaju za objekt DZIR v Trzinu.",
            "Urban Petranovič je diplomiral na Fakulteti za arhitekturo v Ljubljani leta 2012. Po diplomi je sodeloval v biroju Bevk Perović in pri več natečajih ter leta 2016 s sodelavci prejel 1. nagrado za objekt DZIR v Trzinu. Že od študija se specializira za arhitekturne vizualizacije, ki jih izdeluje za številne biroje po svetu.",
          ]}
        />
      </Section>

      <Section title="Ekipa">
        <TeamList members={TEAM} />
      </Section>
      <Section title="Nagrade in razstave" className="lg:mt-40">
        <AwardsList awards={AWARDS} />
      </Section>
    </div>
  );
}
