export type Category =
  "visestambeni-objekti" | "javni-objekti" | "kuce" | "stanovi";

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
  image?: {
    src?: string;
    label?: string;
    ratio?: string;
  };
};

const p = (slug: string, title: string, category: Category): Project => ({
  slug,
  title,
  category,
});

export const PROJECTS: Project[] = [
  {
    slug: "projekat-0",
    title: "Kuća Test",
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
    image: {
      label: "Kuća Test – glavna fotografija",
      src: "/images/arch2.webp",
    },
  },
  {
    slug: "projekat-1",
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
    image: {
      label: "Kuća Koritno – glavna fotografija",
      src: "/images/arch1.jpeg",
    },
  },
  {
    slug: "projekat-2",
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
    image: {
      label: "Kuća Koritno – glavna fotografija",
      src: "/images/arch3.webp",
    },
  },
  {
    slug: "projekat-3",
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
    image: {
      label: "Kuća Koritno – glavna fotografija",
      src: "/images/arch4.webp",
    },
  },
  {
    slug: "projekat-0",
    title: "Kuća Test",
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
    image: {
      label: "Kuća Test – glavna fotografija",
      src: "/images/arch3.webp",
    },
  },
  {
    slug: "projekat-1",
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
    image: {
      label: "Kuća Koritno – glavna fotografija",
      src: "/images/arch2.webp",
    },
  },
  {
    slug: "projekat-2",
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
    image: {
      label: "Kuća Koritno – glavna fotografija",
      src: "/images/arch4.webp",
    },
  },
  {
    slug: "projekat-3",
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
    image: {
      label: "Kuća Koritno – glavna fotografija",
      src: "/images/arch3.webp",
    },
  },
  {
    slug: "projekat-0",
    title: "Kuća Test",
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
    image: {
      label: "Kuća Test – glavna fotografija",
      src: "/images/arch2.webp",
    },
  },
  {
    slug: "projekat-1",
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
    image: {
      label: "Kuća Koritno – glavna fotografija",
      src: "/images/arch1.jpeg",
    },
  },
  {
    slug: "projekat-2",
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
    image: {
      label: "Kuća Koritno – glavna fotografija",
      src: "/images/arch3.webp",
    },
  },
  {
    slug: "projekat-3",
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
    image: {
      label: "Kuća Koritno – glavna fotografija",
      src: "/images/arch4.webp",
    },
  },
];

export const bySlug = (slug: string) => PROJECTS.find((x) => x.slug === slug);
export const categoryLabel = (c: Category) =>
  CATEGORIES.find((x) => x.slug === c)!.label;
