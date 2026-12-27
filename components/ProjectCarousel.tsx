"use client";

import { useRef, useState } from "react";
import Image from "next/image";

type Img = { src?: string; alt?: string };

export default function ProjectCarousel({ images }: { images: Img[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const count = images.length;

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollTo({
      left: ((i + count) % count) * el.clientWidth,
      behavior: "smooth",
    });
  };

  const arrow =
    "p-2 text-[#919191] transition-colors hover:text-[#1e367b] cursor-pointer focus-visible:text-[#1e367b]";

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Galerija"
      className="flex flex-1 flex-col"
    >
      {/* Na mobilnom 4:3, na velikim ekranima popunjava preostalu visinu */}
      <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-0 lg:flex-1">
        <div
          ref={track}
          onScroll={(e) => {
            const el = e.currentTarget;
            setIndex(Math.round(el.scrollLeft / el.clientWidth));
          }}
          className="absolute inset-0 flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto [&::-webkit-scrollbar]:hidden"
        >
          {images.map((img, i) => (
            <div
              key={i}
              className="relative h-full w-full shrink-0 snap-start bg-[#1e367b]/10"
            >
              {img.src ? (
                <Image
                  src={img.src}
                  alt={img.alt ?? ""}
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm tracking-[0.3em] text-[#1e367b]/40 uppercase">
                  Galerija {i + 1}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {count > 1 && (
        <div className="mt-2 flex items-center justify-end gap-2 text-sm text-[#919191]">
          <button
            type="button"
            className={arrow}
            onClick={() => go(index - 1)}
            aria-label="Prethodna slika"
          >
            ‹
          </button>
          <span className="tabular-nums">
            {index + 1} / {count}
          </span>
          <button
            type="button"
            className={arrow}
            onClick={() => go(index + 1)}
            aria-label="Sledeća slika"
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}
