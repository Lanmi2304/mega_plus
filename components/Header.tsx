import Link from "next/link";

const links = [
  { href: "/info", label: "Info" },
  { href: "/projekti", label: "Projekti" },
];

export default function Header() {
  return (
    <header className="flex absolute z-20 w-full flex-wrap items-baseline justify-between gap-x-8 gap-y-2 px-4 py-5 sm:px-8 lg:px-20">
      <Link
        href="/"
        className="font-semibold italic tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        Mega Plus
      </Link>
      <nav aria-label="Glavna navigacija" className="flex gap-6">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
