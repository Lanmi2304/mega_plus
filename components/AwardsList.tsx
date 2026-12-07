export type AwardYear = [year: string, items: string[]];

export default function AwardsList({ awards }: { awards: AwardYear[] }) {
  return (
    <ul className="max-w-[68ch] space-y-20 lg:mt-20">
      {awards.map(([year, items]) => (
        <li
          key={year}
          className={`flex flex-col ${
            Number(year) % 2 === 0 ? "items-baseline" : "items-end text-right"
          }`}
        >
          <strong className="block">{year}</strong>
          <ul className="mt-1 space-y-1">
            {items.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
