import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageTitle from "@/components/PageTitle";
import Placeholder from "@/components/Placeholder";
import Prose from "@/components/Prose";
import ProjectFacts from "@/components/ProjectFacts";
import ProjectGallery from "@/components/ProjectGallery";
import ProjectPager from "@/components/ProjectPager";
import { PROJECTS, bySlug, categoryLabel } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

// export const dynamicParams = false;
export const generateStaticParams = () =>
  PROJECTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pr = bySlug(slug);
  if (!pr) return {};
  return {
    title: pr.title,
    description:
      pr.description?.[0] ?? `${pr.title} – ${categoryLabel(pr.category)}`,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const pr = bySlug(slug);
  if (!pr) notFound();
  const i = PROJECTS.indexOf(pr);
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  return (
    <article>
      <p className="mt-2">
        <Link href="/projekti" className="underline-offset-4 hover:underline">
          ← Projekti
        </Link>
      </p>
      <PageTitle>{pr.title}</PageTitle>
      <Placeholder label={`${pr.title} – glavna fotografija`} ratio="16 / 9" />
      <div className="mt-8">
        <Prose paragraphs={pr.description ?? ["Opis projekta bo dodan."]} />
      </div>
      <ProjectFacts project={pr} />
      <ProjectGallery title={pr.title} />
      <ProjectPager prev={prev} next={next} />
    </article>
  );
}
