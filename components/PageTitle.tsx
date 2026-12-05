export default function PageTitle({ children }: { children: React.ReactNode }) {
  return <h1 className="mb-6 mt-4 text-3xl font-medium leading-tight tracking-tight sm:text-5xl">{children}</h1>;
}
