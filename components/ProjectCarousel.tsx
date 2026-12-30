"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type Img = { src?: string; alt?: string };

export default function ProjectCarousel({
  images,
  interval = 800,
}: {
  images: Img[];
  interval?: number;
}) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const count = images.length;
  const paused = hovered || focused;

  const go = (i: number) => setIndex((i + count) % count);

  useEffect(() => {
    if (paused || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setTimeout(() => setIndex((index + 1) % count), interval);
    return () => clearTimeout(timer);
  }, [index, paused, count, interval]);

  const arrow =
    "p-2 text-[#919191] transition-colors hover:text-[#1e367b] cursor-pointer focus-visible:text-[#1e367b]";

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Galerija"
      className="flex flex-1 flex-col"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
    >
      {/* Na mobilnom 4:3, na velikim ekranima popunjava preostalu visinu */}
      <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-0 lg:flex-1">
        {images.map((img, i) => (
          <div
            key={i}
            aria-hidden={i !== index}
            className={`absolute inset-0 bg-[#e8ebf2] ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          >
            {img.src ? (
              <Image
                src={img.src}
                alt={img.alt ?? ""}
                fill
                loading="eager"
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
