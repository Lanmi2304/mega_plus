export default function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="138 220 291 127"
      role="img"
      aria-label="Megaplus logo"
      className={`fill-current stroke-current ${className ?? ""}`}
    >
      <polygon points="213.46,222.37 256.54,222.37 184.05,344.56 140.15,344.56" />
      <polygon points="260.95,344.43 260.95,270.56 290.11,222.37 333.19,222.37" />
      <polygon points="336.89,321.9 336.89,251.81 348.11,251.81 365.77,222.37 408.85,222.37 391.39,251.81 426.78,251.81 405.24,289.31 369.14,289.31 349.81,321.9" />
      <g fill="none" strokeWidth="3">
        <polyline points="240.8,344.56 196.89,344.56 249.07,257.61 249.07,344.43 240.8,344.56 240.95,344.3" />
        <polyline points="316.28,342.88 272.98,342.88 324.44,257.12 324.44,342.76 316.28,342.88 316.44,342.63" />
      </g>
    </svg>
  );
}
