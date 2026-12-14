// import Link from "next/link";
// import HeroCarousel from "@/components/HeroCarousel";
// import Logo from "@/components/Logo";

// const linkovi = [
//   { naziv: "Projektanti", href: "/projektanti" },
//   { naziv: "Projekti", href: "/projekti" },
//   { naziv: "Saradnja", href: "/saradnja" },
//   { naziv: "Kontakt", href: "/kontakt" },
// ];

// export default function Home() {
//   return (
//     <main className="flex min-h-dvh flex-col gap-6 bg-white p-[2.4vw] font-[Arial,Helvetica,sans-serif] text-[#1e367b] lg:h-dvh">
//       <header className="flex items-center justify-between gap-4">
//         <h1 className="text-[clamp(2.5rem,min(8.4vw,15vh),12rem)] leading-none">
//           MEGAPLUS
//         </h1>
//         <Logo className="h-20 w-[min(15vw,26vh)] min-w-20 shrink-0 fill-black" />
//       </header>

//       <div className="flex flex-1 flex-col gap-8 lg:min-h-0 lg:flex-row lg:items-end lg:gap-[5vw]">
//         <HeroCarousel />

//         <nav aria-label="Glavna navigacija">
//           <ul className="space-y-1 text-base font-bold uppercase">
//             {linkovi.map((link) => (
//               <li key={link.href}>
//                 <Link
//                   href={link.href}
//                   className="underline-offset-4 hover:underline"
//                 >
//                   {link.naziv}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         </nav>
//       </div>
//     </main>
//   );
// }

import Link from "next/link";
import { Archivo } from "next/font/google";
import HeroCarousel from "@/components/HeroCarousel";
import Logo from "@/components/Logo";

const font = Archivo({ subsets: ["latin", "latin-ext"] });

const linkovi = ["Projektanti", "Projekti", "Saradnja", "Kontakt"];
const link = "underline-offset-8 hover:underline";

export default function Home() {
  return (
    <main
      className={`${font.className} flex min-h-dvh flex-col bg-white text-[#1e367b] lg:h-dvh`}
    >
      <div className="flex flex-1 flex-col lg:min-h-0 lg:flex-row">
        <section className="order-2 flex flex-col justify-between gap-12 px-6 py-10 lg:order-1 lg:w-[42%] lg:shrink-0 lg:px-[4vw] lg:pb-8">
          <div className="my-auto">
            <h1 className="max-w-[13ch] text-[clamp(2.5rem,min(4.6vw,9vh),5.5rem)] leading-[1.05] font-light tracking-tight">
              Projektni biro Megaplus D.O.O. Beograd
            </h1>
            <p className="mt-6 max-w-sm leading-relaxed text-neutral-600">
              Gradjevinski arhitekstonski projektni biro za projektovanje
              objekata u Beogradu
            </p>
            <Link
              href="/projekti"
              className="mt-10 inline-block border-b border-current pb-1"
            >
              Pogledajte projekte
            </Link>
          </div>
          <p className="text-sm text-neutral-500">
            Adresa 12, Grad, info@primer.rs
          </p>
        </section>

        {/* container-type omogućava da kosina prati visinu (cqh), pa je ugao uvek isti */}
        <div className="order-1 h-[60vh] lg:[container-type:size] lg:order-2 lg:h-auto lg:flex-1">
          <HeroCarousel className="h-full lg:[clip-path:polygon(59cqh_0,100%_0,100%_100%,0_100%)]" />
        </div>
      </div>
    </main>
  );
}
