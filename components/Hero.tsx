"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import ImageComponent from "@/components/ImageComponent";

type Slide = { slug: string; title: string };

const IMAGES = [
  "/images/arch1.jpeg",
  "/images/arch2.webp",
  "/images/arch3.webp",
];

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

export default function Hero({
  slides,
  interval = 4000,
  title,
}: {
  slides: Slide[];
  interval?: number;
  title: string;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const next = useCallback(
    () => setIndex((i) => (i + 1) % slides.length),
    [slides.length],
  );

  // timer se resetuje pri svakoj promeni slike, pa ručni klik ne "preskoči" odmah
  useEffect(() => {
    if (paused || reduced || slides.length < 2) return;
    const id = window.setTimeout(next, interval);
    return () => window.clearTimeout(id);
  }, [index, paused, reduced, interval, next, slides.length]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Izbrani projekti"
      className="relative -mx-4 h-dvh overflow-hidden sm:-mx-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        aria-live={paused || reduced ? "polite" : "off"}
        className="absolute inset-0"
      >
        {slides.map((s, i) => (
          <Link
            key={s.slug}
            href={`/projekti/${s.slug}`}
            aria-roledescription="slide"
            aria-label={`${i + 1} od ${slides.length}: ${s.title}`}
            inert={i !== index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <ImageComponent
              src={`${IMAGES[i % IMAGES.length]}`}
              label={s.title}
              ratio="auto"
              className="h-full border-0"
            />
          </Link>
        ))}
      </div>

      <h1 className="pointer-events-none absolute right-4 bottom-16 left-4 z-20 text-4xl leading-tight font-medium tracking-tight text-white sm:left-8 sm:text-6xl">
        {title}
      </h1>

      <div className="absolute inset-x-0 bottom-3 flex justify-center text-white mix-blend-difference">
        {slides.map((s, i) => (
          <button
            key={s.slug}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Slika ${i + 1} od ${slides.length}: ${s.title}`}
            aria-current={i === index ? "true" : undefined}
            className="group p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0"
          >
            <span
              className={`block h-1.5 w-1.5 rounded-full bg-current transition-opacity ${
                i === index
                  ? "opacity-100"
                  : "opacity-40 group-hover:opacity-70"
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
