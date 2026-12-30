import Link from "next/link";
import HomeCarousel, { type Slide } from "@/components/HeroCarousel";

const slides: Slide[] = [
  { src: "/images/jove_ilica_naslovna.jpg", alt: "Projekat 1" },
  { src: "/images/jove_ilica_2.jpg", alt: "Projekat 2" },
  { src: "/images/kapetan_misina_2.jpg", alt: "Projekat 3" },
  { src: "/images/kapetan_misina_naslovna.jpg", alt: "Projekat 4" },
];

export default function HomeLayout() {
  return (
    <main className="grid grid-cols-1 gap-x-[4.8vw] gap-y-6 bg-white px-6 text-[#1E367B] md:grid-cols-2 md:items-end">
      <div className="h-[50vh] min-w-0 md:h-[75vh]">
        <HomeCarousel
          slides={slides}
          interval={4000}
          className="h-full w-full"
        />
      </div>

      <div className="min-w-0">
        <h1 className="mb-4 text-2xl font-bold tracking-wide md:text-5xl">
          Projektni Biro Megaplus D.O.O
        </h1>
        <p className="text-sm leading-snug tracking-wide text-[#1E367B]/80 md:text-base">
          Lore ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <Link
          href="/projekti"
          className="mt-4 inline-block text-2xl tracking-wide underline"
        >
          Pogledaj Projekte
        </Link>
      </div>
    </main>
  );
}
