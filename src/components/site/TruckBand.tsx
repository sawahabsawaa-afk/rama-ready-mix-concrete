import logo from "@/assets/shree-rama-navbar-logo.png.asset.json";

function Wheel({ cx }: { cx: number }) {
  return (
    <g>
      <circle cx={cx} cy={134} r={18} className="fill-ink" />
      <circle cx={cx} cy={134} r={9.5} className="fill-card" />
      <g className="truck-wheel stroke-ink" strokeWidth={2.2} strokeLinecap="round">
        <line x1={cx - 7} y1={134} x2={cx + 7} y2={134} />
        <line x1={cx} y1={127} x2={cx} y2={141} />
      </g>
      <circle cx={cx} cy={134} r={2.6} className="fill-accent" />
    </g>
  );
}

/** A transit mixer carrying the company logo that drives across a quiet road strip. */
export function TruckBand() {
  return (
    <section aria-label="Shree Rama transit mixer on the road" className="relative mt-20 overflow-hidden border-y border-border bg-secondary/60 md:mt-24">
      <div className="relative h-28 sm:h-36 md:h-44">
        <div className="truck-drive absolute bottom-[0.75rem] left-0 w-52 sm:w-64 md:w-80">
          <svg viewBox="0 0 350 156" role="img" aria-label="Concrete mixer truck with the Shree Rama logo" className="truck-bob block h-auto w-full">
            {/* chute and hopper */}
            <path d="M24 90 10 122h8l15-27z" className="fill-ink" />
            <path d="M30 52 54 36l9 11-19 17z" className="fill-ink" />
            {/* drum */}
            <g transform="rotate(-7 140 82)">
              <path d="M40 62q0-12 20-16l130-9q42 4 46 44-4 38-46 42L60 114q-20-4-20-16z" className="fill-card stroke-ink/25" strokeWidth={1.5} />
              <path d="M44 58q4-10 16-12l14-1v70l-14-1q-14-3-18-12z" className="fill-accent" />
              <path d="M200 37.5q12 2 20 8v72q-8 5-20 6.5z" className="fill-accent" />
              <image href={logo.url} x={80} y={54} width={114} height={40.7} preserveAspectRatio="xMidYMid meet" />
            </g>
            {/* drum cradle and chassis */}
            <path d="M60 118 80 108h130l24 10z" className="fill-ink/85" />
            <rect x={22} y={116} width={306} height={9} rx={2} className="fill-ink" />
            {/* cab */}
            <path d="M250 117V62q0-7 7-7h36l27 28q5 5 5 12v22z" className="fill-card stroke-ink/25" strokeWidth={1.5} />
            <path d="M261 63h29l20 22h-49z" className="fill-primary/80" />
            <rect x={250} y={98} width={75} height={5} className="fill-accent" />
            <rect x={322} y={108} width={16} height={11} rx={2} className="fill-ink" />
            <rect x={320} y={96} width={6} height={7} rx={1.5} className="fill-accent-soft" />
            {/* wheels */}
            <Wheel cx={68} />
            <Wheel cx={110} />
            <Wheel cx={288} />
          </svg>
        </div>
        <div aria-hidden="true" className="truck-road absolute inset-x-0 bottom-1.5 h-[3px]" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-4 h-px bg-ink/25" />
      </div>
    </section>
  );
}
