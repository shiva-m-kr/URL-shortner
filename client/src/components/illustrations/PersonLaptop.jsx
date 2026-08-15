export default function PersonLaptop({ className = "" }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* seated body */}
      <path d="M55 190c-6-28 2-52 22-60h46c20 8 28 32 22 60H55Z" fill="#0e1b2c" />
      {/* legs crossed */}
      <path d="M60 188c-4-16 6-30 22-32 10-1 18 4 20 4s10-5 20-4c16 2 26 16 22 32" stroke="#0e1b2c" strokeWidth="0" />
      <path d="M48 186c10-20 30-24 52-24s42 4 52 24" fill="#10b76a" />
      {/* laptop */}
      <rect x="70" y="128" width="60" height="38" rx="4" fill="#ffffff" stroke="#0e1b2c" strokeWidth="3" />
      <rect x="78" y="136" width="44" height="4" rx="2" fill="#e1eaff" />
      <rect x="78" y="146" width="30" height="4" rx="2" fill="#e1eaff" />
      <path d="M64 166h72l6 8H58l6-8Z" fill="#0e1b2c" />
      {/* torso / hoodie */}
      <path d="M72 128c-10-30 4-52 28-52s38 22 28 52c-16 8-40 8-56 0Z" fill="#10b76a" />
      <path d="M84 84c4 10 4 18 0 26M116 84c-4 10-4 18 0 26" stroke="#0a8f52" strokeWidth="3" strokeLinecap="round" />
      {/* head */}
      <circle cx="100" cy="60" r="22" fill="#f3c9a1" />
      <path d="M78 56c0-16 10-28 22-28s22 12 22 28c-6-6-14-10-22-10s-16 4-22 10Z" fill="#0e1b2c" />
      {/* arms toward laptop */}
      <path d="M76 118c-6 6-10 12-10 18M124 118c6 6 10 12 10 18" stroke="#0a8f52" strokeWidth="10" strokeLinecap="round" />
    </svg>
  );
}
