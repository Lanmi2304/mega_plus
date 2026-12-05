export type Category =
  | "visestambeni-objekti"
  | "javni-objekti"
  | "kuce"
  | "stanovi";

export const CATEGORIES: { slug: Category; label: string }[] = [
  { slug: "visestambeni-objekti", label: "Višestambeni objekti" },
  { slug: "javni-objekti", label: "Javni objekti" },
  { slug: "kuce", label: "Kuće" },
  { slug: "stanovi", label: "Stanovi" },
];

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
};

const p = (slug: string, title: string, category: Category): Project => ({
  slug,
  title,
  category,
});

export const PROJECTS: Project[] = [
  p(
    "visestambeni-objekat-dvorakova",
    "Višestambeni objekat Dvořakova",
    "visestambeni-objekti",
  ),
  p("dolgi-most-2", "Stambeno naselje Dolgi most 2", "visestambeni-objekti"),
  p("hisa-rudnik", "Kuća Rudnik", "kuce"),
  {
    slug: "hisa-koritno",
    title: "Kuća Koritno",
    category: "kuce",
    location: "Koritno",
    status: "realizovano",
    year: "2025",
    area: "190 m²",
    program: "porodična kuća",
    description: [
      "Kubični volumen kuće sa razigranom unutrašnjošću, koja se odražava na fasadi kroz naizgled nasumično raspoređene otvore. Njihov položaj i oblik zaklanjaju poglede ka unutrašnjosti i usmeravaju poglede ka okolnim planinskim vrhovima i zelenilu.",
      "Naselje Koritno nalazi se na ivici rečno-glečarske terase korita reke Save Dolinke, jugoistočno od Bleda. Na severu lokacije nalazi se upečatljiva panorama Alpa i Karavanki, dok se na jugu pružaju pogledi na zelenilo, uz dobru osunčanost.",
      "Unutrašnji prostor je razigran, sa različitim visinama prostorija i različitim nivoima. Program je organizovan vertikalno, pri čemu se nivo privatnosti povećava sa visinom. Kuhinja sa trpezarijom nalazi se u prizemlju, dnevna soba pola etaže iznad, spavaće sobe u potkrovlju, a pomoćne prostorije u suterenu.",
    ],
  },
  p("erjavceva", "Višestambeni objekat Erjavčeva", "visestambeni-objekti"),
  p("vila-bled", "Kompleks Vila Bled", "javni-objekti"),
  p("hisa-bukovje", "Kuća Bukovje", "kuce"),
  p("hotel-brdo", "Hotel Brdo", "javni-objekti"),
  p("hisa-alva", "Kuća Alva", "kuce"),
  p("hisa-mraz", "Kuća Mraz", "kuce"),
  p(
    "zavod-za-prestajanje-kazni",
    "Zavod za izvršenje kazne zatvora Ljubljana",
    "javni-objekti",
  ),
  p("hisa-kodeljevo", "Kuća Kodeljevo", "kuce"),
  p("hisa-v-celju", "Kuća u Celju", "kuce"),
  p(
    "stanovanjska-soseska-litijska-pesarska",
    "Stambeno naselje Litijska – Pesarska",
    "visestambeni-objekti",
  ),
  p("dom-zascite-in-resevanja", "Dom zaštite i spasavanja", "javni-objekti"),
  p("stanovanje-mesarska", "Stan Mesarska", "stanovi"),
  p(
    "vecstanovanjski-objekt-livade",
    "Višestambeni objekat Livade",
    "visestambeni-objekti",
  ),
  p("gen-i", "Poslovna zgrada Gen-i", "javni-objekti"),
  p("hisa-rakitna", "Kuća Rakitna", "kuce"),
  p("nova-sodna-stavba", "Nova sudska zgrada", "javni-objekti"),
  p(
    "prenova-prostorov-nove-univerze",
    "Rekonstrukcija prostora Novog univerziteta",
    "javni-objekti",
  ),
  p(
    "stanovanjska-soseska-zelena-jama",
    "Stambeno naselje Zelena Jama",
    "visestambeni-objekti",
  ),
  p(
    "stanovanjsko-poslovni-objekt-nt6",
    "Stambeno-poslovni objekat NT6",
    "visestambeni-objekti",
  ),
  p("crnuski-bajer", "Naselje Črnuški bajer", "visestambeni-objekti"),
  p("stanovanje-ob-bregu", "Stan Ob bregu", "stanovi"),
  p("zidanica-smarjeta", "Vikendica Šmarjeta", "kuce"),
  p(
    "centralna-univerzitetna-knjiznica",
    "Centralna univerzitetska biblioteka",
    "javni-objekti",
  ),
  p("hisa-ribno", "Kuća Ribno", "kuce"),
  p("vila-v-istri", "Vila u Istri", "kuce"),
  p("stanovanje-pod-gradom", "Stan Pod gradom", "stanovi"),
  p("mansarda-savlje", "Potkrovlje Savlje", "stanovi"),
  p("hisa-rozna-dolina", "Kuća Rožna dolina", "kuce"),
  p("hisa-na-barju-2", "Kuća na Barju", "kuce"),
  p("stanovanje-barjanska", "Stan Barjanska", "stanovi"),
  p("farma", "Farma", "kuce"),
  p("villetta-artemidoro", "Vila Artemidoro", "kuce"),
  p("tozd-bar", "TOZD bar", "javni-objekti"),
  p("center-znanosti", "Centar nauke", "javni-objekti"),
  p("atrijska-hisa-na-bledu", "Atrijumska kuća na Bledu", "kuce"),
  p("stanovanje-radovljica", "Stan Radovljica", "stanovi"),
  p("izobrazevalni-objekt-ursiks", "Obrazovni objekat URSIKS", "javni-objekti"),
  p("kopalisce-vevce", "Kupalište Vevče", "javni-objekti"),
  p("soseska-aro", "Naselje Aro", "visestambeni-objekti"),
  p("hisa-dov", "Kuća Dov", "kuce"),
  p("hisa-na-plani", "Kuća Na Plani", "kuce"),
];

export const bySlug = (slug: string) => PROJECTS.find((x) => x.slug === slug);
export const categoryLabel = (c: Category) =>
  CATEGORIES.find((x) => x.slug === c)!.label;
