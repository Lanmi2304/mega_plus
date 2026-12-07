import Link from "next/link";

const links = [
  { href: "/projekti", label: "Projekti" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Header() {
  return (
    <header className="fixed top-0 z-20 mx-auto flex w-full flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border border-b-black bg-white/10 px-4 py-5 backdrop-blur-md sm:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <Link
          href="/"
          className="font-semibold tracking-tight italic focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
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
      </div>
    </header>
  );
}
