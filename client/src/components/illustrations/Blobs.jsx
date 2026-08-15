export function HeroBlobs() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 1200 700"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="1080" cy="120" r="220" fill="#e1eaff" opacity="0.6" />
      <circle cx="60" cy="560" r="180" fill="#d3f5e4" opacity="0.7" />
      <circle cx="620" cy="40" r="90" fill="#d3f5e4" opacity="0.5" />
    </svg>
  );
}

export function ChainLink({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
      <path d="M9.5 14.5 14.5 9.5" />
      <path d="M11 6.5 12.6 4.9a3.6 3.6 0 0 1 5.1 5.1L16 11.6" />
      <path d="M13 17.5 11.4 19.1a3.6 3.6 0 0 1-5.1-5.1L8 12.4" />
    </svg>
  );
}
