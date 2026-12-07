export default function Prose({
  paragraphs,
  className,
  children,
}: {
  paragraphs?: string[];
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`max-w-[68ch] space-y-4 leading-relaxed tracking-wide ${className || ""}`}
    >
      {paragraphs?.map((t, i) => (
        <p key={i}>{t}</p>
      ))}
      {children}
    </div>
  );
}
