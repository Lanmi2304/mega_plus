export type Category =
  "visestambeni-objekti" | "javni-objekti" | "kuce" | "stanovi";

export const CATEGORIES: { slug: Category; label: string }[] = [
  { slug: "visestambeni-objekti", label: "Višestambeni objekti" },
  { slug: "javni-objekti", label: "Javni objekti" },
  { slug: "kuce", label: "Kuće" },
  { slug: "stanovi", label: "Stanovi" },
];

type Img = { src?: string; alt?: string };

export type Project = {
  slug: string;
  title: string;
  category: Category;
  location?: string;
  status?: string;
  year?: string;
  area?: string;
  program?: string;
  description?: string[];
  images?: {
    src?: string;
    label?: string;
    ratio?: string;
  }[];
  gallery?: Img[];
};

const p = (slug: string, title: string, category: Category): Project => ({
  slug,
  title,
  category,
});

export const PROJECTS: Project[] = [
  {
    slug: "jove-ilica",
    title: "Jove Ilića",
    category: "kuce",
    location: "Beograd",
    status: "realizovano",
    year: "2024",
    area: "7500 m²",
    program: "porodična kuća",
    description: [
      "Višespratni stambeno-poslovni objekat na uglu ulice Jove Ilića i Lepeničke oblikovan kao ritmično raščlanjena ugaona masa koja prati nagib terena, čiji volumen je razložen lođama, dubokim konzolnim ugaonim terasama i povlačenjem poslednjih spratova.",
      "Naglašavanjem međuspratnih venaca i vertikalnih pilastra uveden je strog modularni ritam, dok tamni antracit akcenti naglašavaju vertikale, stvaraju dubinu i jasnu granicu između pune zidne površine i zone otvora i poluzatvorenih lođa.",
    ],
    images: [
      {
        label: "Jove Ilića – glavna fotografija",
        src: "/images/jove_ilica/jove_ilica_1.webp",
      },
      {
        label: "Jove Ilića – side fotografija",
        src: "/images/jove_ilica/jove_ilica_2.webp",
      },
      {
        label: "Jove Ilića – siroka fotografija",
        src: "/images/jove_ilica/jove_ilica_3.webp",
      },
    ],
    gallery: [
      { src: "/images/jove_ilica/carousel/jove_ilica_2.1.webp" },
      { src: "/images/jove_ilica/carousel/jove_ilica_2.2.webp" },
      { src: "/images/jove_ilica/carousel/jove_ilica_2.3.webp" },
      { src: "/images/jove_ilica/carousel/jove_ilica_2.4.webp" },
      { src: "/images/jove_ilica/carousel/jove_ilica_2.5.webp" },
      { src: "/images/jove_ilica/carousel/jove_ilica_2.6.webp" },
      { src: "/images/jove_ilica/carousel/jove_ilica_2.7.webp" },
      { src: "/images/jove_ilica/carousel/jove_ilica_2.8.webp" },
      { src: "/images/jove_ilica/carousel/jove_ilica_2.9.webp" },
      { src: "/images/jove_ilica/carousel/jove_ilica_2.10.webp" },
      { src: "/images/jove_ilica/carousel/jove_ilica_2.11.webp" },
    ],
  },
  {
    slug: "kapetan-misina",
    title: "Kapetan Mišina",
    category: "kuce",
    location: "Beograd",
    status: "realizovano",
    year: "2023",
    area: "2800 m²",
    program: "porodična kuća",
    description: [
      "Oblikovanje dvostrano uzidanog stambeno-poslovnog objekta u ulici Kapetan Mišina br. 41 se zasniva na savremenom, svedenom izrazu u kojem se kroz volumen, teksture i materijale teži ka uspostavljanju harmoničnog odnosa između savremenih oblikovnih principa, prirodnih materijala i funkcionalnih zahteva stanovanja.",
      "Drveni elementi, primenjeni na bočnim stranama lođa, u okviru fasadnih niša i kroz sistem pokretnih drvenih žaluzina se izdvajaju kao glavni oblikovni motiv, akcenat u materijalizaciji fasade. Promenljiva pozicija drvenih žaluzina čini fasadu vizuelno promenljivom tokom dana.",
    ],
    images: [
      {
        label: "Kapetan Mišina – glavna fotografija",
        src: "/images/kapetan_misina/kapetan_misina_1.webp",
      },
      {
        label: "Kapetan Mišina – side fotografija",
        src: "/images/kapetan_misina/kapetan_misina_2.webp",
      },
      {
        label: "Kapetan Mišina – siroka fotografija",
        src: "/images/kapetan_misina/kapetan_misina_3.webp",
      },
    ],
  },
  {
    slug: "jove",
    title: "Jove Ilića",
    category: "kuce",
    location: "Beograd",
    status: "realizovano",
    year: "2024",
    area: "7500 m²",
    program: "porodična kuća",
    description: [
      "Višespratni stambeno-poslovni objekat na uglu ulice Jove Ilića i Lepeničke oblikovan kao ritmično raščlanjena ugaona masa koja prati nagib terena, čiji volumen je razložen lođama, dubokim konzolnim ugaonim terasama i povlačenjem poslednjih spratova.",
      "Naglašavanjem međuspratnih venaca i vertikalnih pilastra uveden je strog modularni ritam, dok tamni antracit akcenti naglašavaju vertikale, stvaraju dubinu i jasnu granicu između pune zidne površine i zone otvora i poluzatvorenih lođa.",
    ],
    images: [
      {
        label: "Jove Ilića – glavna fotografija",
        src: "/images/jove_ilica/jove_ilica_1.webp",
      },
      {
        label: "Jove Ilića – side fotografija",
        src: "/images/jove_ilica/jove_ilica_2.webp",
      },
      {
        label: "Jove Ilića – siroka fotografija",
        src: "/images/jove_ilica/jove_ilica_3.webp",
      },
    ],
    gallery: [
      { src: "/images/jove_ilica/carousel/jove_ilica_2.1.webp" },
      { src: "/images/jove_ilica/carousel/jove_ilica_2.2.webp" },
      { src: "/images/jove_ilica/carousel/jove_ilica_2.3.webp" },
      { src: "/images/jove_ilica/carousel/jove_ilica_2.4.webp" },
      { src: "/images/jove_ilica/carousel/jove_ilica_2.5.webp" },
      { src: "/images/jove_ilica/carousel/jove_ilica_2.6.webp" },
      { src: "/images/jove_ilica/carousel/jove_ilica_2.7.webp" },
      { src: "/images/jove_ilica/carousel/jove_ilica_2.8.webp" },
      { src: "/images/jove_ilica/carousel/jove_ilica_2.9.webp" },
      { src: "/images/jove_ilica/carousel/jove_ilica_2.10.webp" },
      { src: "/images/jove_ilica/carousel/jove_ilica_2.11.webp" },
    ],
  },
  {
    slug: "kapetan",
    title: "Kapetan Mišina",
    category: "kuce",
    location: "Beograd",
    status: "realizovano",
    year: "2023",
    area: "2800 m²",
    program: "porodična kuća",
    description: [
      "Oblikovanje dvostrano uzidanog stambeno-poslovnog objekta u ulici Kapetan Mišina br. 41 se zasniva na savremenom, svedenom izrazu u kojem se kroz volumen, teksture i materijale teži ka uspostavljanju harmoničnog odnosa između savremenih oblikovnih principa, prirodnih materijala i funkcionalnih zahteva stanovanja.",
      "Drveni elementi, primenjeni na bočnim stranama lođa, u okviru fasadnih niša i kroz sistem pokretnih drvenih žaluzina se izdvajaju kao glavni oblikovni motiv, akcenat u materijalizaciji fasade. Promenljiva pozicija drvenih žaluzina čini fasadu vizuelno promenljivom tokom dana.",
    ],
    images: [
      {
        label: "Kapetan Mišina – glavna fotografija",
        src: "/images/kapetan_misina/kapetan_misina_1.webp",
      },
      {
        label: "Kapetan Mišina – side fotografija",
        src: "/images/kapetan_misina/kapetan_misina_2.webp",
      },
      {
        label: "Kapetan Mišina – siroka fotografija",
        src: "/images/kapetan_misina/kapetan_misina_3.webp",
      },
    ],
  },
];

export const bySlug = (slug: string) => PROJECTS.find((x) => x.slug === slug);
export const categoryLabel = (c: Category) =>
  CATEGORIES.find((x) => x.slug === c)!.label;
