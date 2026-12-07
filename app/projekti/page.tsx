import type { Metadata } from "next";
import CategoryFilter from "@/components/CategoryFilter";
import PageTitle from "@/components/PageTitle";
import ProjectGrid from "@/components/ProjectGrid";
import { CATEGORIES, PROJECTS } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projekti",
  description: "Vsi projekti biroja po kategorijah.",
};

export default async function Projekti({
  searchParams,
}: {
  searchParams: Promise<{ kategorija?: string }>;
}) {
  const { kategorija } = await searchParams;
  const active = CATEGORIES.find((c) => c.slug === kategorija)?.slug;
  const list = active
    ? PROJECTS.filter((p) => p.category === active)
    : PROJECTS;
  return (
    <div className="mx-auto mt-40 max-w-7xl">
      <PageTitle>Projekti</PageTitle>
      <CategoryFilter active={active} />
      <ProjectGrid projects={list} showCategory />
    </div>
  );
}
