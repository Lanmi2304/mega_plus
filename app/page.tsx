import Link from "next/link";
import PageTitle from "@/components/PageTitle";
import ProjectGrid from "@/components/ProjectGrid";
import { PROJECTS } from "@/lib/projects";
import Hero from "@/components/Hero";

const slides = PROJECTS.slice(0, 3).map(({ slug, title }) => ({ slug, title }));

export default function Home() {
  return (
    <>
      <Hero
        slides={slides}
        interval={3000}
        title="Arhitekturni biro iz Ljubljane"
      />
      {/* <p className="mt-8">
        <Link href="/projekti" className="underline underline-offset-4">
          Vsi projekti
        </Link>
      </p> */}
    </>
  );
}
