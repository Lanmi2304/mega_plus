import Link from "next/link";
import ImageComponent from "./ImageComponent";
import { categoryLabel, type Project } from "@/lib/projects";

export default function ProjectCard({
  project,
  showCategory = false,
  ratio = "4 / 3",
}: {
  project: Project;
  showCategory?: boolean;
  ratio?: string;
}) {
  const image = Array.isArray(project.images)
    ? project.images[0]
    : typeof project.images === "string"
      ? { src: project.images }
      : project.images;

  return (
    <Link
      href={`/projekti/${project.slug}`}
      className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
    >
      <ImageComponent
        src={image?.src ?? "/images/arch1.jpeg"}
        label={image?.label ?? project.title}
        ratio={ratio}
      />
      <h3 className="mt-2 font-medium tracking-wide underline-offset-4 group-hover:underline">
        {project.title}
      </h3>
      {showCategory && (
        <p className="text-sm text-neutral-500">
          {categoryLabel(project.category)}
        </p>
      )}
    </Link>
  );
}
