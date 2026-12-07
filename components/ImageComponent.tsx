import Image from "next/image";

type Props = { src: string; label: string; ratio?: string; className?: string };

export default function ImageComponent({
  src,
  label,
  ratio = "4 / 3",
  className = "",
}: Props) {
  return (
    <div
      className={`relative w-full ${className}`}
      style={{ aspectRatio: ratio }}
    >
      <Image
        src={src}
        alt={label}
        fill
        sizes="100vw"
        className="object-cover"
      />
    </div>
  );
}
