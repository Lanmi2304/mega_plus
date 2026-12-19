"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";

const linkovi = [
  { naziv: "Projektanti", href: "/projektanti" },
  { naziv: "Projekti", href: "/projekti" },
  { naziv: "Saradnja", href: "/saradnja" },
  { naziv: "Kontakt", href: "/kontakt" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="grid grid-cols-2 items-center gap-x-[4.8vw] gap-y-4 px-6 py-4 text-[#1e367b] lg:grid-cols-4">
      <Link
        href="/"
        className="col-span-2 text-[6.4vw] leading-snug tracking-[0.25em]"
      >
        MEGAPLUS
      </Link>

      <nav aria-label="Glavna navigacija">
        <ul className="text-sm leading-snug uppercase lg:text-[clamp(0.75rem,1.15vw,1.25rem)]">
          {linkovi.map(({ naziv, href }) => {
            const aktivan =
              pathname === href || pathname.startsWith(`${href}/`);
            return (
              <li key={href} className="leading-snug tracking-[0.2em]">
                <Link
                  href={href}
                  aria-current={aktivan ? "page" : undefined}
                  className="text-[#1e367b] hover:text-[#1e367b]/50 aria-[current=page]:font-bold aria-[current=page]:text-[#1e367b]"
                >
                  {naziv}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <Link href="/" aria-label="Početna" className="justify-self-end">
        <Logo className="w-28 lg:w-[15vw]" />
      </Link>
    </header>
  );
}
