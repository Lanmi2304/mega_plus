import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CATEGORIES, PROJECTS } from "@/lib/projects";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Projekti",
  description: "Svi projekti biroja po kategorijama.",
};

type Props = { searchParams: Promise<{ kategorija?: string }> };

export default function Projekti({ searchParams }: Props) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen px-6 text-[#1e367b] lg:px-[4vw]">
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
    <div className="px-6 pb-24 text-[#1e367b]">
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

      <ul className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <li key={p.slug}>
            <Link href={`/projekti/${p.slug}`} className="group flex flex-col">
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src={
                    p.images?.[i % (p.images?.length || 1)]?.src ||
                    "PLACEHOLDER_IMAGE_URL"
                  }
                  alt={p.title}
                  fill
                  className="object-cover"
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
