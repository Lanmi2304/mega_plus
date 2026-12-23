// Koordinate iz pocetak_animacija.svg: linija ide od (100%, 0) do (67.73%, 100%)
function Linija() {
  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <line
        x1="100"
        y1="0"
        x2="67.73"
        y2="100"
        stroke="#fff"
        strokeWidth="4"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

// Bela verzija loga: originalne plave se ne vide na plavoj pozadini
function Logo() {
  return (
    <svg
      viewBox="138 220 291 127"
      className="w-56 fill-white stroke-white sm:w-80"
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

export default function IntroAnimation() {
  return (
    <div
      aria-hidden="true"
      className="animate-intro-sakrij fixed inset-0 z-[9999] overflow-hidden motion-reduce:hidden"
    >
      {/* Svaki panel nosi svoju polovinu bele linije */}
      <div className="animate-intro-levo absolute inset-0 bg-[#1e367b] [clip-path:polygon(0_0,100%_0,67.73%_100%,0_100%)]">
        <Linija />
        {/* <div className="absolute inset-y-0 left-0 flex w-[84%] flex-col items-center justify-center gap-6">
          <Logo />
          <span className="pl-[0.2em] text-4xl font-bold tracking-[0.2em] text-white sm:text-6xl">
            MEGAPLUS
          </span>
        </div> */}
      </div>
      <div className="animate-intro-desno absolute inset-0 bg-[#1e367b] [clip-path:polygon(100%_0,100%_100%,67.73%_100%)]">
        <Linija />
      </div>
    </div>
  );
}
