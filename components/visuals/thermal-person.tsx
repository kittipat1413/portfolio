/** What an infrared camera sees, with the eight strips the D6T-8L-09 measures. */
export function ThermalPerson({ className, tall }: { className?: string; tall?: boolean }) {
  return (
    <svg
      viewBox={tall ? "-90 -240 580 560" : "0 0 400 320"}
      preserveAspectRatio="xMidYMax slice"
      className={className}
      role="img"
      aria-label="Thermal image of a person, warmest at the face"
    >
      <defs>
        <radialGradient id="th-bg" cx=".5" cy=".85" r=".45">
          <stop offset="0" stopColor="#3b1a78" />
          <stop offset="1" stopColor="#0d0726" />
        </radialGradient>
        <radialGradient id="th-head" cx=".5" cy=".5" r=".55">
          <stop offset="0" stopColor="#fff7cf" />
          <stop offset=".35" stopColor="#ffd23e" />
          <stop offset=".7" stopColor="#ff6a2b" />
          <stop offset="1" stopColor="#d1246b" />
        </radialGradient>
        <radialGradient id="th-body" cx=".5" cy=".1" r=".95">
          <stop offset="0" stopColor="#ff8a2e" />
          <stop offset=".35" stopColor="#e0325f" />
          <stop offset=".75" stopColor="#8a219b" />
          <stop offset="1" stopColor="#4a1c8c" />
        </radialGradient>
        <filter id="th-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <rect x="-400" y="-600" width="1200" height="920" fill="url(#th-bg)" />
      <g filter="url(#th-blur)">
        <path d="M70 340c0-82 44-112 104-122h52c60 10 104 40 104 122z" fill="url(#th-body)" />
        <rect x="172" y="176" width="56" height="62" rx="24" fill="#ff9a35" />
        <ellipse cx="200" cy="124" rx="58" ry="74" fill="url(#th-head)" />
        <path d="M143 104c4-46 28-62 57-62s53 16 57 62c-18-24-34-30-57-30s-39 6-57 30z" fill="#a32390" />
        <ellipse cx="180" cy="122" rx="9" ry="6" fill="#fffbe6" />
        <ellipse cx="220" cy="122" rx="9" ry="6" fill="#fffbe6" />
        <ellipse cx="200" cy="146" rx="9" ry="14" fill="#ffb52e" />
      </g>
      <g fill="none" stroke="#fff">
          {Array.from({ length: 8 }, (_, i) => (
            <rect key={i} x={88 + i * 28} y="34" width="28" height="180" strokeOpacity=".32" />
          ))}
          <rect x="200" y="34" width="28" height="180" strokeWidth="3" />
        </g>
    </svg>
  )
}
