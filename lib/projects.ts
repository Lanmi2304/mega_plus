export type Category =
  "visestambeni-objekti" | "javni-objekti" | "kuce" | "stanovi";

export const CATEGORIES: { slug: Category; label: string }[] = [
  { slug: "visestambeni-objekti", label: "Višestambeni objekti" },
  { slug: "javni-objekti", label: "Javni objekti" },
  { slug: "kuce", label: "Kuće" },
  { slug: "stanovi", label: "Stanovi" },
];

export type Project = {
  slug: string;
  title: string;
  category: Category;
  location?: string;
  status?: string;
  year?: string;
  area?: string;
  program?: string;
  description?: string[];
  images?: {
    src?: string;
    label?: string;
    ratio?: string;
  }[];
};

const p = (slug: string, title: string, category: Category): Project => ({
  slug,
  title,
  category,
});

export const PROJECTS: Project[] = [
  {
    slug: "projekat-0",
    title: "Kuća Test",
    category: "kuce",
    location: "Beograd",
    status: "realizovano",
    year: "2025",
    area: "190 m²",
    program: "porodična kuća",
    description: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nunc ut aliquam aliquam, nunc nisl aliquet nunc, eget aliquam nisl nunc eget nunc. Sed euismod, nunc ut aliquam aliquam, nunc nisl aliquet nunc, eget aliquam nisl nunc eget nunc.",
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nunc ut aliquam aliquam, nunc nisl aliquet nunc, eget aliquam nisl nunc eget nunc. Sed euismod, nunc ut aliquam aliquam, nunc nisl aliquet nunc, eget aliquam nisl nunc eget nunc.",
    ],
    images: [
      {
        label: "Kuća Test – glavna fotografija",
        src: "/images/jove_ilica_naslovna.jpg",
      },
      {
        label: "Kuća Test – glavna fotografija",
        src: "/images/jove_ilica_naslovna.jpg",
      },
      {
        label: "Kuća Test – glavna fotografija",
        src: "/images/jove_ilica_naslovna.jpg",
      },
    ],
  },
];

export const bySlug = (slug: string) => PROJECTS.find((x) => x.slug === slug);
export const categoryLabel = (c: Category) =>
  CATEGORIES.find((x) => x.slug === c)!.label;
