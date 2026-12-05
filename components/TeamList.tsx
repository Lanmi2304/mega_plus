export default function TeamList({ members }: { members: string[] }) {
  return (
    <ul className="columns-1 gap-8 sm:columns-2 lg:columns-3">
      {members.map((m) => <li key={m}>{m}</li>)}
    </ul>
  );
}
