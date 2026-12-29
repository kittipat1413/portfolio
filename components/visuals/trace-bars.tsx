import { cn } from "@/lib/utils"

/** The timings from docs/images/uptrace1.png in the ticket-reservation repository. */
const spans = [
  { name: "POST /concerts", start: 0, ms: 21.4 },
  { name: "CreateConcert", start: 1.5, ms: 19.4 },
  { name: "db.Connect", start: 2.4, ms: 13.2, slow: true },
  { name: "db.Query", start: 15.6, ms: 4.9 },
]

export function TraceBars({ className }: { className?: string }) {
  return (
    <ul className={cn("grid gap-4", className)} aria-label="One request, 21.4 ms, split into its steps">
      {spans.map((s) => (
        <li key={s.name}>
          <p className="flex justify-between text-sm font-medium">
            <span>{s.name}</span>
            <span className="tabular-nums">{s.ms} ms</span>
          </p>
          <div className="mt-1.5 h-3 rounded-full bg-white/10">
            <div
              className={cn("h-full rounded-full", s.slow ? "bg-[#ffb340]" : "bg-[#5ac8c8]")}
              style={{ marginLeft: `${(s.start / 21.4) * 100}%`, width: `${(s.ms / 21.4) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  )
}
