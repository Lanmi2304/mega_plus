import ImageComponent from "./ImageComponent";

export default function ProjectGallery({
  count = 4,
  title,
}: {
  count?: number;
  title: string;
}) {
  return (
    <div className="my-8 grid gap-4 sm:grid-cols-2">
      {Array.from({ length: count }, (_, i) => (
        <ImageComponent
          key={i}
          label={`${title} – fotografija ${i + 1}`}
          ratio={i % 2 === 0 ? "4 / 5" : "4 / 3"}
        />
      ))}
    </div>
  );
}
