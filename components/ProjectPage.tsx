import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import ProjectCarousel from "@/components/ProjectCarousel";

type Img = { src?: string; alt?: string };

export type ProjectLayoutProps = {
  /** Za h1 (nevidljiv, mockup nema naslov) */
  title: string;
  /** Pasusi opisa */
  description?: string[];
  /** Slot za podatke (Lokacija, Godina, Površina) – npr. <ProjectFacts project={pr} /> */
  facts?: ReactNode;
  /** Velika vertikalna slika levo */
  mainImage?: Img;
  /** Vertikalna slika desno (počinje niže) */
  sideImage?: Img;
  /** Slike za carousel iznad desne slike */
  gallery?: Img[];
  /** Panorama preko cele širine */
  wideImage?: Img;
  nextHref?: string;
};

/** Slika ili placeholder, uvek sa fiksnim odnosom stranica (nema skakanja layouta). */
function Media({
  img,
  w,
  h,
  label,
  sizes,
  priority,
}: {
  img?: Img;
  w: number;
  h: number;
  label: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div
      className="relative w-full overflow-hidden bg-[#1e367b]/10"
      style={{ aspectRatio: `${w} / ${h}` }}
    >
      {img?.src ? (
        <Image
          src={img.src}
          alt={img.alt ?? ""}
          fill
          sizes={sizes}
          className="object-cover"
          priority={priority}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-sm tracking-[0.3em] text-[#1e367b]/40 uppercase">
          {label}
        </div>
      )}
    </div>
  );
}

const text =
  "text-[15px] leading-snug lg:text-[clamp(15px,1.3vw,26px)] lg:leading-[1.2]";

export default function ProjectLayout({
  title,
  description,
  facts,
  mainImage,
  sideImage,
  gallery,
  wideImage,
  nextHref,
}: ProjectLayoutProps) {
  // Bez slika prikazuje tri placeholdera
  const slides = gallery?.length ? gallery : [{}, {}, {}];
  console.log(123, gallery);

  return (
    <article className="mt-40 px-6 pb-24 text-[#1e367b]">
      <h1 className="sr-only">{title}</h1>

      {/* Dve kolone jednake visine */}
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-x-[5.5vw]">
        {/* Leva kolona: glavna slika + podaci i opis */}
        <div>
          <Media
            img={mainImage}
            w={1617}
            h={2314}
            label="Slika 1"
            sizes="(min-width: 1024px) 45vw, 100vw"
            priority
          />

          <div className="mt-8 lg:mt-[6.8vw] lg:ml-[55%]">
            {facts && <div className={text}>{facts}</div>}

            {description && description.length > 0 && (
              <div
                className={`mt-10 space-y-4 text-[#919191] lg:mt-[4.9vw] ${text}`}
              >
                {description.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Desna kolona: carousel popunjava prostor, slika ostaje poravnata po dnu */}
        <div className="flex flex-col gap-10 lg:gap-[3vw]">
          <div className="flex flex-col lg:min-h-[20vw] lg:flex-1">
            <ProjectCarousel images={slides} />
          </div>
          <Media
            img={sideImage}
            w={2000}
            h={3000}
            label="Slika 2"
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
        </div>
      </div>

      {/* Panorama preko cele širine */}
      <div className="mt-10 lg:mt-[5.2vw]">
        <Media img={wideImage} w={3000} h={655} label="Slika 3" sizes="100vw" />
      </div>

      {/* Sledeći projekat */}
      {nextHref && (
        <div className="mt-8 flex justify-end lg:mt-[6vw]">
          <Link
            href={nextHref}
            aria-label="Sledeći projekat"
            className="p-2 text-[#919191] transition-colors hover:text-[#1e367b]"
          >
            <svg
              viewBox="0 0 10 20"
              className="h-6 w-auto lg:h-8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <polyline points="2,2 8,10 2,18" />
            </svg>
          </Link>
        </div>
      )}
    </article>
  );
}
