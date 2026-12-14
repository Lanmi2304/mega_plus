// import ProjectCard from "./ProjectCard";
// import type { Project } from "@/lib/projects";

// const RATIOS = [
//   "4 / 5",
//   "4 / 3",
//   "1 / 1",
//   "3 / 4",
//   "16 / 10",
//   "4 / 5",
//   "5 / 4",
// ];

// export default function ProjectGrid({
//   projects,
//   showCategory,
//   label,
// }: {
//   projects: Project[];
//   showCategory?: boolean;
//   label?: string;
// }) {
//   if (projects.length === 0) {
//     return <p className="text-neutral-500">Nema dostupnih projekata.</p>;
//   }
//   return (
//     <ul
//       aria-label={label}
//       className="columns-1 gap-14 sm:columns-2 lg:columns-3"
//     >
//       {projects.map((p, i) => (
//         <li key={p.slug} className="mb-8 break-inside-avoid">
//           <ProjectCard
//             project={p}
//             showCategory={showCategory}
//             ratio={RATIOS[i % RATIOS.length]}
//           />
//         </li>
//       ))}
//     </ul>
//   );
// }

import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Archivo } from "next/font/google";
import { CATEGORIES, PROJECTS } from "@/lib/projects";

const font = Archivo({ subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  title: "Projekti",
  description: "Svi projekti biroja po kategorijama.",
};

// Šablon od 7 polja koji se ponavlja i popunjava 4 reda bez rupa
const polja = [
  "sm:col-span-2 lg:col-span-8 lg:row-span-2",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4 lg:row-span-2",
  "sm:col-span-2 lg:col-span-8",
  "lg:col-span-4",
  "lg:col-span-4",
];
const nijanse = ["#aab4d0", "#97a3c4", "#c5cce0"];

type Props = { searchParams: Promise<{ kategorija?: string }> };

export default function Projekti({ searchParams }: Props) {
  return (
    <Suspense
      fallback={
        <div
          className={`${font.className} min-h-screen px-6 pt-32 text-[#1e367b] lg:px-[4vw]`}
        >
          <h1 className="text-5xl font-light tracking-tight lg:text-7xl">
            Projekti
          </h1>
        </div>
      }
    >
      <Sadrzaj searchParams={searchParams} />
    </Suspense>
  );
}

async function Sadrzaj({ searchParams }: Props) {
  const { kategorija } = await searchParams;
  const active = CATEGORIES.find((c) => c.slug === kategorija)?.slug;
  const list = active
    ? PROJECTS.filter((p) => p.category === active)
    : PROJECTS;

  const filteri = [
    { slug: undefined, label: "Svi" },
    ...CATEGORIES.map((c) => ({ slug: c.slug, label: c.label })),
  ];

  return (
    <div
      className={`${font.className} px-6 pt-32 pb-24 text-[#1e367b] lg:px-[4vw]`}
    >
      <header className="mb-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <h1 className="text-5xl font-light tracking-tight lg:text-7xl">
          Projekti
        </h1>
        <nav aria-label="Kategorije">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {filteri.map((f) => (
              <li key={f.label}>
                <Link
                  href={f.slug ? `/projekti?kategorija=${f.slug}` : "/projekti"}
                  scroll={false}
                  aria-current={f.slug === active ? "page" : undefined}
                  className={`border-b pb-1 ${f.slug === active ? "border-current" : "border-transparent text-neutral-500 hover:text-[#1e367b]"}`}
                >
                  {f.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <ul className="grid grid-flow-dense auto-rows-[260px] grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2 lg:auto-rows-[clamp(220px,19vw,340px)] lg:grid-cols-12">
        {list.map((p, i) => (
          <li key={p.slug} className={polja[i % polja.length]}>
            <Link
              href={`/projekti/${p.slug}`}
              className="group flex h-full flex-col"
            >
              {/* Placeholder: ovde kasnije ide <Image fill className="object-cover" /> */}
              <div className="relative flex-1 overflow-hidden">
                <div
                  className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.03]"
                  style={{ backgroundColor: nijanse[i % nijanse.length] }}
                />
              </div>
              <div className="flex justify-between gap-4 pt-3 text-sm">
                <h2>{p.title}</h2>
                <span className="text-neutral-500">
                  {CATEGORIES.find((c) => c.slug === p.category)?.label}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
