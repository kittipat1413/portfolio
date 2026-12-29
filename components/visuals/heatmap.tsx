import data from "@/lib/engagement.json"
import { cn } from "@/lib/utils"

export type Channel = keyof typeof data
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

/** Real engagement by day and hour. A square root scale keeps quiet hours visible next to big spikes. */
export function Heatmap({ channel, labels = true, className }: { channel: Channel; labels?: boolean; className?: string }) {
  return (
    <div className={className} role="img" aria-label={`Engagement on ${channel} by day and hour, darker is more`}>
      <div className={cn("grid gap-[3px]", labels && "sm:gap-1")}>
        {data[channel].map((row, d) => (
          <div key={DAYS[d]} className={cn("grid items-center gap-[3px]", labels ? "grid-cols-[2.4rem_repeat(24,1fr)] sm:gap-1" : "grid-cols-[repeat(24,1fr)]")}>
            {labels && <span className="text-xs text-muted-foreground">{DAYS[d]}</span>}
            {row.map((v, h) => (
              <span
                key={h}
                className={cn("rounded-[3px] bg-primary transition-opacity duration-500", labels ? "h-7 sm:h-9 sm:rounded-md" : "aspect-[3/4]")}
                style={{ opacity: 0.05 + 0.95 * Math.sqrt(v / 100) }}
              />
            ))}
          </div>
        ))}
      </div>
      {labels && (
        <div className="mt-2 grid grid-cols-4 pl-[2.6rem] text-xs text-muted-foreground">
          <span>00:00</span>
          <span>06:00</span>
          <span>12:00</span>
          <span>18:00</span>
        </div>
      )}
    </div>
  )
}
