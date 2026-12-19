import Link from "next/link";
import HomeCarousel, { type Slide } from "@/components/HeroCarousel";

const slides: Slide[] = [
  { src: "/images/jove_ilica_naslovna.jpg", alt: "Projekat 1" },
  { src: "/images/jove_ilica_2.jpg", alt: "Projekat 2" },
  { src: "/images/kapetan_misina_2.jpg", alt: "Projekat 3" },
  { src: "/images/kapetan_misina_naslovna.jpg", alt: "Projekat 4" },
];

const links = [
  { href: "/projektanti", label: "Projektanti" },
  { href: "/projekti", label: "Projekti" },
  { href: "/saradnja", label: "Saradnja" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function HomeLayout() {
  return (
    <main className="flex flex-col items-end bg-white px-6 text-[#1E367B] md:flex-row">
      <div className="h-[50vh] w-full md:h-[75vh] md:w-1/2">
        <HomeCarousel
          slides={slides}
          interval={4000}
          className="h-full w-full md:h-full"
        />
      </div>
      <div className="mt-6 mb-6 md:mt-0 md:ml-20 md:w-1/2">
        <h1 className="mb-4 text-2xl font-bold tracking-[0.2em] text-[#1E367B] md:text-5xl">
          Projektni Biro Megaplus D.O.O
        </h1>
        <p className="text-sm leading-snug tracking-[0.2em] text-[#1E367B]/80 md:text-base">
          Lore ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <button className="mt-4 cursor-pointer rounded text-2xl tracking-[0.2em] text-[#1E367B] underline">
          Pogledaj Projekte
        </button>
      </div>
    </main>
  );
}
