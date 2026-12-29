/** Drawings of the real hardware, so no manufacturer photos are needed. */

const SEGMENTS: Record<string, string> = {
  "0": "abcdef",
  "1": "bc",
  "2": "abged",
  "3": "abgcd",
  "8": "abcdefg",
  "9": "abcdfg",
}
const BARS: Record<string, [number, number, number, number]> = {
  a: [1.2, 0, 7.6, 1.8],
  b: [8.4, 1.2, 1.8, 7.2],
  c: [8.4, 9.8, 1.8, 7.2],
  d: [1.2, 16.4, 7.6, 1.8],
  e: [-0.2, 9.8, 1.8, 7.2],
  f: [-0.2, 1.2, 1.8, 7.2],
  g: [1.2, 8.2, 7.6, 1.8],
}

function Digits({ text, x, y, scale }: { text: string; x: number; y: number; scale: number }) {
  let cursor = 0
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill="#f2f6ff">
      {Array.from(text).map((ch, i) => {
        if (ch === ".") {
          cursor += 2.4
          return <circle key={i} cx={cursor - 3} cy={17.3} r={1.2} />
        }
        const at = cursor
        cursor += 14
        return (
          <g key={i} transform={`translate(${at} 0)`}>
            {Array.from(SEGMENTS[ch]).map((s) => {
              const [bx, by, w, h] = BARS[s]
              return <rect key={s} x={bx} y={by} width={w} height={h} rx={0.8} />
            })}
          </g>
        )
      })}
    </g>
  )
}

export function PowerMeter({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 330" className={className} role="img" aria-label="Panel power meter showing three voltages">
      <defs>
        <linearGradient id="pm-case" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5b5e66" />
          <stop offset=".25" stopColor="#2c2e33" />
          <stop offset="1" stopColor="#121316" />
        </linearGradient>
        <linearGradient id="pm-lcd" x1="0" y1="0" x2=".4" y2="1">
          <stop offset="0" stopColor="#3f73ff" />
          <stop offset="1" stopColor="#1638d6" />
        </linearGradient>
        <linearGradient id="pm-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".32" />
          <stop offset=".45" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="pm-key" cx=".4" cy=".3" r=".8">
          <stop offset="0" stopColor="#c9d3e2" />
          <stop offset="1" stopColor="#66707f" />
        </radialGradient>
      </defs>
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={48 + i * 19} y={2} width={14} height={16} rx={2} fill="#2f9e57" />
      ))}
      <rect x="6" y="14" width="308" height="312" rx="22" fill="url(#pm-case)" />
      <rect x="7.5" y="15.5" width="305" height="309" rx="20.5" fill="none" stroke="#fff" strokeOpacity=".16" />
      <rect x="30" y="40" width="260" height="212" rx="9" fill="url(#pm-lcd)" />
      {["230.1", "229.8", "231.0"].map((v, i) => (
        <g key={v}>
          <text x="48" y={86 + i * 58} fontSize="17" fontWeight="600" fill="#f2f6ff">
            L{i + 1}
          </text>
          <Digits text={v} x={104} y={60 + i * 58} scale={2.15} />
          <text x="262" y={98 + i * 58} fontSize="17" fontWeight="600" fill="#f2f6ff">
            V
          </text>
        </g>
      ))}
      <rect x="30" y="40" width="260" height="212" rx="9" fill="url(#pm-glass)" />
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={74 + i * 57} cy={288} r={14} fill="url(#pm-key)" />
      ))}
    </svg>
  )
}

export function Esp8266({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 150" className={className} role="img" aria-label="ESP8266 Wi-Fi board">
      <defs>
        <linearGradient id="esp-pcb" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2b3a4a" />
          <stop offset="1" stopColor="#111b26" />
        </linearGradient>
        <linearGradient id="esp-can" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4f5f7" />
          <stop offset=".5" stopColor="#b9bec6" />
          <stop offset="1" stopColor="#dfe2e6" />
        </linearGradient>
      </defs>
      <rect x="4" y="8" width="232" height="134" rx="10" fill="url(#esp-pcb)" />
      {Array.from({ length: 15 }, (_, i) => (
        <g key={i} fill="#e6c25a">
          <circle cx={18 + i * 14.6} cy={19} r={4} />
          <circle cx={18 + i * 14.6} cy={131} r={4} />
        </g>
      ))}
      <path d="M20 44h20v10H20v10h20v10H20v10h20v10H20v12" fill="none" stroke="#e6c25a" strokeWidth="4" />
      <rect x="54" y="38" width="92" height="74" rx="4" fill="url(#esp-can)" />
      <text x="100" y="80" fontSize="14" fontWeight="600" textAnchor="middle" fill="#3a3e45">
        ESP8266
      </text>
      <rect x="160" y="44" width="26" height="26" rx="2" fill="#0b0d10" />
      <rect x="160" y="84" width="14" height="14" rx="2" fill="#d9dce0" />
      <rect x="180" y="84" width="14" height="14" rx="2" fill="#d9dce0" />
      <rect x="206" y="56" width="32" height="38" rx="4" fill="#cfd3d8" />
      <circle cx="198" cy="50" r="3.5" fill="#5ab0ff" />
    </svg>
  )
}

export function Transceiver({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 150" className={className} role="img" aria-label="MAX485 transceiver chip">
      <defs>
        <linearGradient id="tr-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a4d54" />
          <stop offset="1" stopColor="#15161a" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} fill="#c3c8cf">
          <rect x="8" y={26 + i * 28} width="26" height="12" rx="2" />
          <rect x="126" y={26 + i * 28} width="26" height="12" rx="2" />
        </g>
      ))}
      <rect x="30" y="12" width="100" height="126" rx="8" fill="url(#tr-body)" />
      <circle cx="48" cy="30" r="6" fill="#0b0c0e" />
      <text x="80" y="82" fontSize="17" fontWeight="600" textAnchor="middle" fill="#c3c8cf">
        MAX485
      </text>
    </svg>
  )
}

export function RaspberryPi({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 160" className={className} role="img" aria-label="Raspberry Pi computer">
      <defs>
        <linearGradient id="pi-pcb" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2fa866" />
          <stop offset="1" stopColor="#0f6638" />
        </linearGradient>
        <linearGradient id="pi-metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f1f3f5" />
          <stop offset="1" stopColor="#a5abb4" />
        </linearGradient>
      </defs>
      <rect x="4" y="6" width="222" height="148" rx="12" fill="url(#pi-pcb)" />
      <rect x="22" y="14" width="146" height="20" rx="3" fill="#17181b" />
      {Array.from({ length: 20 }, (_, i) => (
        <g key={i} fill="#e6c25a">
          <circle cx={29 + i * 7} cy={20} r={2} />
          <circle cx={29 + i * 7} cy={28} r={2} />
        </g>
      ))}
      <rect x="62" y="56" width="50" height="50" rx="4" fill="url(#pi-metal)" />
      <rect x="126" y="62" width="34" height="42" rx="3" fill="#17181b" />
      <rect x="184" y="16" width="52" height="36" rx="3" fill="url(#pi-metal)" />
      <rect x="184" y="60" width="52" height="36" rx="3" fill="url(#pi-metal)" />
      <rect x="184" y="104" width="52" height="40" rx="3" fill="url(#pi-metal)" />
      <rect x="28" y="136" width="26" height="20" rx="3" fill="url(#pi-metal)" />
      <rect x="74" y="136" width="36" height="20" rx="3" fill="url(#pi-metal)" />
      <circle cx="24" cy="66" r="3.5" fill="#ff5a4d" />
      <circle cx="24" cy="80" r="3.5" fill="#8dff9a" />
    </svg>
  )
}

export function D6tSensor({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 150" className={className} role="img" aria-label="Omron D6T thermal sensor">
      <defs>
        <radialGradient id="d6-lens" cx=".38" cy=".32" r=".8">
          <stop offset="0" stopColor="#8a8fa0" />
          <stop offset=".35" stopColor="#363a47" />
          <stop offset="1" stopColor="#0d0e13" />
        </radialGradient>
        <linearGradient id="d6-pcb" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2fa866" />
          <stop offset="1" stopColor="#0f6638" />
        </linearGradient>
      </defs>
      <rect x="22" y="14" width="116" height="122" rx="8" fill="url(#d6-pcb)" />
      <rect x="36" y="26" width="88" height="80" rx="6" fill="#c9ced6" />
      <circle cx="80" cy="66" r="33" fill="#8b919b" />
      <circle cx="80" cy="66" r="28" fill="url(#d6-lens)" />
      <rect x="52" y="112" width="56" height="16" rx="3" fill="#f3f1ea" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={60 + i * 11} y={116} width={5} height={8} fill="#b8902f" />
      ))}
    </svg>
  )
}

export function Platform({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 150" className={className} role="img" aria-label="Dashboard on a screen">
      <defs>
        <linearGradient id="pf-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#12264d" />
          <stop offset="1" stopColor="#0a1429" />
        </linearGradient>
        <linearGradient id="pf-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4ba3ff" stopOpacity=".7" />
          <stop offset="1" stopColor="#4ba3ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M92 118h36l5 24H87z" fill="#aeb4bc" />
      <rect x="66" y="138" width="88" height="7" rx="3.5" fill="#c8cdd4" />
      <rect x="8" y="4" width="204" height="118" rx="9" fill="#25272c" />
      <rect x="15" y="11" width="190" height="104" rx="4" fill="url(#pf-screen)" />
      <path d="M22 88l24-14 20 8 26-34 24 18 26-30 22 14 34-26v84H22z" fill="url(#pf-area)" />
      <path d="M22 88l24-14 20 8 26-34 24 18 26-30 22 14 34-26" fill="none" stroke="#7cc0ff" strokeWidth="3" />
    </svg>
  )
}

export function Database({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 150" className={className} role="img" aria-label="Central database">
      <defs>
        <linearGradient id="db-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8d949e" />
          <stop offset=".35" stopColor="#eceef1" />
          <stop offset="1" stopColor="#7c838d" />
        </linearGradient>
      </defs>
      {[2, 1, 0].map((i) => (
        <g key={i} transform={`translate(0 ${i * 40})`}>
          <path d="M24 26v26c0 11 25 18 56 18s56-7 56-18V26z" fill="url(#db-side)" />
          <ellipse cx="80" cy="26" rx="56" ry="18" fill="#f6f7f9" />
          <circle cx="42" cy="52" r="4" fill="#33c46a" />
        </g>
      ))}
    </svg>
  )
}
