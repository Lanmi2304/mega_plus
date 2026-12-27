import { categoryLabel, type Project } from "@/lib/projects";

export default function ProjectFacts({ project }: { project: Project }) {
  const rows: [string, string | undefined][] = [
    ["Lokacija", project.location],
    ["Status", project.status],
    ["Godina", project.year],
    ["Površina", project.area],
    ["Program", project.program],
    ["Kategorija", categoryLabel(project.category)],
  ];
  return (
    <dl className="my-8 grid grid-cols-[max-content_1fr] gap-x-6 gap-y-1">
      {rows
        .filter(([, v]) => v)
        .map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="text-neutral-500">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
    </dl>
  );
}
