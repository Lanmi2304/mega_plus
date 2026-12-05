import Link from "next/link";
import Placeholder from "./Placeholder";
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
  return (
    <Link
      href={`/projekti/${project.slug}`}
      className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
    >
      <Placeholder label={project.title} ratio={ratio} />
      <h3 className="mt-2 font-medium underline-offset-4 group-hover:underline">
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
