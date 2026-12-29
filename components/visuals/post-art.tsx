import Image from "next/image"
import { certificates } from "@/lib/site"

export type PostArtName = "app-of-apps" | "certificate" | "layers" | "shutdown" | "options"

const line = { fill: "none", stroke: "currentColor", strokeWidth: 2 }

/** One small drawing per article, in the site's own colours. */
const drawings: Record<Exclude<PostArtName, "certificate">, React.ReactNode> = {
  // One parent application that creates the others.
  "app-of-apps": (
    <>
      <path {...line} className="text-input" d="M100 46v18M40 82V64h120v18M100 64v18" />
      <rect x="76" y="14" width="48" height="32" rx="9" className="fill-primary" />
      {[18, 78, 138].map((x) => (
        <g key={x}>
          <rect x={x} y="82" width="44" height="30" rx="9" className="fill-primary/20" />
          <path
            d={`M${x + 15} 97l5 5 9-10`}
            fill="none"
            className="stroke-primary"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}
    </>
  ),
  // Dependencies point to the middle.
  layers: (
    <>
      <circle cx="100" cy="64" r="56" className="fill-primary/10" />
      <circle cx="100" cy="64" r="39" className="fill-primary/20" />
      <circle cx="100" cy="64" r="21" className="fill-primary" />
      <path
        d="M176 64h-46m9-8-9 8 9 8"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  // Requests already running finish after the stop signal, new ones are refused.
  shutdown: (
    <>
      <rect x="20" y="24" width="112" height="14" rx="7" className="fill-primary" />
      <rect x="44" y="50" width="104" height="14" rx="7" className="fill-primary" />
      <rect x="66" y="76" width="56" height="14" rx="7" className="fill-primary" />
      <rect x="112" y="102" width="68" height="13" rx="6.5" {...line} strokeDasharray="5 5" className="text-input" />
      <path d="M100 10v108" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  // Turn on only what you need.
  options: (
    <>
      {[true, false, true].map((on, i) => (
        <g key={i} transform={`translate(34 ${14 + i * 37})`}>
          <rect y="8" width={[72, 54, 64][i]} height="10" rx="5" className="fill-input" />
          <rect x="88" width="46" height="26" rx="13" className={on ? "fill-primary" : "fill-input"} />
          <circle cx={on ? 121 : 101} cy="13" r="10" fill="#fff" />
        </g>
      ))}
    </>
  ),
}

export function PostArt({ name, className }: { name: PostArtName; className?: string }) {
  if (name === "certificate") {
    return <Image src={certificates[0].image} alt="" width={1040} height={1040} className={`${className} object-contain`} />
  }
  return (
    <svg viewBox="0 0 200 128" className={className} aria-hidden>
      {drawings[name]}
    </svg>
  )
}
