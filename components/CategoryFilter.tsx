import Link from "next/link";
import { CATEGORIES, type Category } from "@/lib/projects";

export default function CategoryFilter({ active }: { active?: Category }) {
  const item = (href: string, label: string, current: boolean) => (
    <li key={href}>
      <Link
        href={href}
        aria-current={current ? "true" : undefined}
        className={`inline-block   border-b-1  px-4 py-1 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
          current
            ? " bg-neutral-900 text-white  dark:bg-neutral-100 dark:text-neutral-900"
            : " dark:border-neutral-700"
        }`}
      >
        {label}
      </Link>
    </li>
  );
  return (
    <nav aria-label="Filter po kategoriji" className="mb-8">
      <ul className="flex flex-wrap gap-2">
        {item("/projekti", "Vsi", !active)}
        {CATEGORIES.map((c) =>
          item(`/projekti?kategorija=${c.slug}`, c.label, active === c.slug),
        )}
      </ul>
    </nav>
  );
}
