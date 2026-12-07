export default function Section({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={`mt-12 ${className || ""}`}>
      <h2 className="mb-3 text-6xl font-semibold lg:text-7xl">{title}</h2>
      {children}
    </section>
  );
}
