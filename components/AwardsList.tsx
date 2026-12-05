export type AwardYear = [year: string, items: string[]];

export default function AwardsList({ awards }: { awards: AwardYear[] }) {
  return (
    <ul className="max-w-[68ch] space-y-5">
      {awards.map(([year, items]) => (
        <li key={year}>
          <strong className="block">{year}</strong>
          <ul className="mt-1 space-y-1">
            {items.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </li>
      ))}
    </ul>
  );
}
