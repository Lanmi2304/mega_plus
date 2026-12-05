type Props = { label: string; ratio?: string; className?: string };

export default function Placeholder({ label, ratio = "4 / 3", className = "" }: Props) {
  return (
    <div
      role="img"
      aria-label={`Mesto za fotografijo: ${label}`}
      style={{ aspectRatio: ratio }}
      className={`grid w-full place-items-center border border-neutral-300 bg-neutral-200 p-4 text-center text-sm text-neutral-500 [background-image:repeating-linear-gradient(45deg,transparent,transparent_12px,rgba(0,0,0,.04)_12px,rgba(0,0,0,.04)_24px)] dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-400 dark:[background-image:repeating-linear-gradient(45deg,transparent,transparent_12px,rgba(255,255,255,.04)_12px,rgba(255,255,255,.04)_24px)] ${className}`}
    >
      <span>{label}</span>
    </div>
  );
}
