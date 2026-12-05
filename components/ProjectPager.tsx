import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectPager({ prev, next }: { prev: Project; next: Project }) {
  const cls = "underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";
  return (
    <nav aria-label="Med projekti" className="mt-12 flex justify-between gap-4 border-t border-neutral-300 pt-6 dark:border-neutral-700">
      <Link href={`/projekti/${prev.slug}`} className={cls}>← {prev.title}</Link>
      <Link href={`/projekti/${next.slug}`} className={`${cls} text-right`}>{next.title} →</Link>
    </nav>
  );
}
