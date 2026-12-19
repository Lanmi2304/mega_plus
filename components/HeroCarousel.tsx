"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type Slide = {
  /** Putanja slike (npr. "/slike/1.jpg"). Ako je izostavljena, prikazuje se placeholder. */
  src?: string;
  alt?: string;
};

type Props = {
  slides: Slide[];
  /** Vreme izmene slika u ms */
  interval?: number;
  className?: string;
};

export default function HomeCarousel({
  slides,
  interval = 4000,
  className = "",
}: Props) {
  const [index, setIndex] = useState(0);

  // Timeout zavisi od `index`, pa se klikom na tačkicu tajmer sam resetuje.
  useEffect(() => {
    if (slides.length < 2) return;
    const t = setTimeout(
      () => setIndex((i) => (i + 1) % slides.length),
      interval,
    );
    return () => clearTimeout(t);
  }, [index, interval, slides.length]);

  return (
    <div
      className={`relative overflow-hidden bg-[#1E367B] ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label="Galerija"
    >
      {slides.map((slide, i) => (
        <div
          key={i}
          aria-hidden={i !== index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        >
          {slide.src ? (
            <Image
              src={slide.src}
              alt={slide.alt ?? ""}
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
              priority={i === 0}
            />
          ) : (
            // Placeholder umesto slike
            <div className="flex h-full w-full items-center justify-center text-sm tracking-[0.3em] text-white/40 uppercase">
              Slika {i + 1}
            </div>
          )}
        </div>
      ))}

      {/* Beli dugmići dole */}
      {slides.length > 1 && (
        <div className="absolute inset-x-0 bottom-4 z-10 flex justify-center gap-1 md:bottom-6">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Slika ${i + 1}`}
              aria-current={i === index}
              className="group cursor-pointer p-2"
            >
              <span
                className={`block h-2.5 w-2.5 rounded-full border border-white transition-colors md:h-3 md:w-3 ${
                  i === index
                    ? "bg-white"
                    : "bg-transparent group-hover:bg-white/60"
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
