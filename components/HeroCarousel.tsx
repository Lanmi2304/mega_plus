// "use client";

// import Image from "next/image";
// import { useEffect, useState } from "react";

// // Kad stignu slike: stavi ih u public/slike/ i upiši putanju u src
// const slajdovi: { src?: string; alt: string }[] = [
//   { alt: "Slika 1" },
//   { alt: "Slika 2" },
//   { alt: "Slika 3" },
//   { alt: "Slika 4" },
// ];

// const INTERVAL = 4000; // ms

// export default function HeroCarousel() {
//   const [aktivan, setAktivan] = useState(0);

//   // Tajmer kreće iznova posle svake promene, pa i posle klika na tačkicu
//   useEffect(() => {
//     if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
//     const t = setTimeout(
//       () => setAktivan((i) => (i + 1) % slajdovi.length),
//       INTERVAL,
//     );
//     return () => clearTimeout(t);
//   }, [aktivan]);

//   return (
//     <section
//       aria-roledescription="carousel"
//       aria-label="Izdvojene slike"
//       className="relative aspect-square w-full overflow-hidden bg-[#1e367b] lg:aspect-auto lg:h-full lg:w-[45vw] lg:shrink-0"
//     >
//       {slajdovi.map((slajd, i) => (
//         <div
//           key={slajd.alt}
//           aria-hidden={i !== aktivan}
//           className={`absolute inset-0 transition-opacity duration-700 ${i === aktivan ? "opacity-100" : "opacity-0"}`}
//         >
//           {slajd.src ? (
//             <Image
//               src={slajd.src}
//               alt={slajd.alt}
//               fill
//               priority={i === 0}
//               sizes="(min-width: 1024px) 45vw, 100vw"
//               className="object-cover"
//             />
//           ) : (
//             <div className="flex h-full items-center justify-center text-2xl text-white/60">
//               {slajd.alt}
//             </div>
//           )}
//         </div>
//       ))}

//       <div className="absolute inset-x-0 bottom-3 flex justify-center">
//         {slajdovi.map((slajd, i) => (
//           <button
//             key={slajd.alt}
//             type="button"
//             onClick={() => setAktivan(i)}
//             aria-label={`Prikaži: ${slajd.alt}`}
//             aria-current={i === aktivan}
//             className="cursor-pointer p-2"
//           >
//             <span
//               className={`block size-2.5 rounded-full shadow ${i === aktivan ? "bg-white" : "bg-white/40"}`}
//             />
//           </button>
//         ))}
//       </div>
//     </section>
//   );
// }

"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// Kad stignu slike: stavi ih u public/slike/ i upiši putanju u src
const slajdovi: { src?: string; alt: string }[] = [
  { src: "/images/jove_ilica_naslovna.jpg", alt: "Slika 1" },
  { src: "/images/kapetan_misina_naslovna.jpg", alt: "Slika 2" },
  { src: "/images/kapetan_misina_2.jpg", alt: "Slika 3" },
  { src: "/images/jove_ilica_2.jpg", alt: "Slika 4" },
];

const INTERVAL = 4000; // ms

// Privremene nijanse, da se vidi promena slajdova
const nijanse = ["#aab4d0", "#97a3c4", "#b9c1d8", "#8b98bd"];

export default function HeroCarousel({
  className = "",
}: {
  className?: string;
}) {
  const [aktivan, setAktivan] = useState(0);

  // Tajmer kreće iznova posle svake promene, pa i posle klika na tačkicu
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(
      () => setAktivan((i) => (i + 1) % slajdovi.length),
      INTERVAL,
    );
    return () => clearTimeout(t);
  }, [aktivan]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Izdvojene slike"
      className={`relative w-full overflow-hidden ${className}`}
    >
      {slajdovi.map((slajd, i) => (
        <div
          key={slajd.alt}
          aria-hidden={i !== aktivan}
          className={`absolute inset-0 transition-opacity duration-700 ${i === aktivan ? "opacity-100" : "opacity-0"}`}
        >
          {slajd.src ? (
            <Image
              src={slajd.src}
              alt={slajd.alt}
              fill
              priority={i === 0}
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
          ) : (
            <div
              className="flex h-full items-center justify-center text-white"
              style={{ backgroundColor: nijanse[i % nijanse.length] }}
            >
              {slajd.alt}
            </div>
          )}
        </div>
      ))}

      <div className="absolute right-4 bottom-4 flex justify-end lg:right-[3vw] lg:bottom-6">
        {slajdovi.map((slajd, i) => (
          <button
            key={slajd.alt}
            type="button"
            onClick={() => setAktivan(i)}
            aria-label={`Prikaži: ${slajd.alt}`}
            aria-current={i === aktivan}
            className="cursor-pointer p-2"
          >
            <span
              className={`block h-1.5 -skew-x-[30deg] shadow transition-all ${i === aktivan ? "w-8 bg-white" : "w-4 bg-white/60"}`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
