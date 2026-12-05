export default function Prose({ paragraphs, children }: { paragraphs?: string[]; children?: React.ReactNode }) {
  return (
    <div className="max-w-[68ch] space-y-4 leading-relaxed">
      {paragraphs?.map((t, i) => <p key={i}>{t}</p>)}
      {children}
    </div>
  );
}
