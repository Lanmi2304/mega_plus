import ProjectCard from "./ProjectCard";
import type { Project } from "@/lib/projects";

const RATIOS = [
  "4 / 5",
  "4 / 3",
  "1 / 1",
  "3 / 4",
  "16 / 10",
  "4 / 5",
  "5 / 4",
];

export default function ProjectGrid({
  projects,
  showCategory,
  label,
}: {
  projects: Project[];
  showCategory?: boolean;
  label?: string;
}) {
  if (projects.length === 0) {
    return (
      <p className="text-neutral-500">V tej kategoriji še ni projektov.</p>
    );
  }
  return (
    <ul
      aria-label={label}
      className="columns-1 gap-14 sm:columns-2 lg:columns-3"
    >
      {projects.map((p, i) => (
        <li key={p.slug} className="mb-8 break-inside-avoid">
          <ProjectCard
            project={p}
            showCategory={showCategory}
            ratio={RATIOS[i % RATIOS.length]}
          />
        </li>
      ))}
    </ul>
  );
}
