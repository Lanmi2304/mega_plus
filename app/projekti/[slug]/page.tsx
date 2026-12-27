import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectLayout from "@/components/ProjectPage";
import ProjectFacts from "@/components/ProjectFacts";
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
  const next = PROJECTS[(i + 1) % PROJECTS.length];

  return (
    <ProjectLayout
      title={pr.title}
      description={pr.description}
      facts={<ProjectFacts project={pr} />}
      mainImage={
        pr.images?.[0] ? { src: pr.images[0].src, alt: pr.title } : undefined
      }
      sideImage={
        pr.images?.[1] ? { src: pr.images[1].src, alt: pr.title } : undefined
      }
      wideImage={
        pr.images?.[2] ? { src: pr.images[2].src, alt: pr.title } : undefined
      }
      gallery={pr.gallery}
      // sideImage i wideImage: dodati kad projekti dobiju dodatne slike
      nextHref={`/projekti/${next.slug}`}
    />
  );
}
