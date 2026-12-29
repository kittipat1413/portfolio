"use client"

import { useState } from "react"
import { Heatmap, type Channel } from "@/components/visuals/heatmap"
import { cn } from "@/lib/utils"

/** Peaks from datasets/df_day_vs_time.csv in the project repository. */
const channels: { id: Channel; name: string; peak: string }[] = [
  { id: "facebook", name: "Facebook", peak: "Thursday at 19:00" },
  { id: "instagram", name: "Instagram", peak: "Friday at 11:00" },
  { id: "twitter", name: "Twitter", peak: "Friday at 19:00" },
  { id: "youtube", name: "YouTube", peak: "Friday at 17:00" },
]

export function EngagementExplorer() {
  const [active, setActive] = useState(channels[0])
  return (
    <div className="tile p-5 sm:p-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <p aria-live="polite" className="text-2xl font-semibold leading-tight tracking-tight sm:text-4xl">
          {active.name} is busiest on <br className="hidden sm:block" />
          {active.peak}.
        </p>
        <div role="group" aria-label="Platform" className="flex max-w-full gap-1 self-start overflow-x-auto rounded-full bg-foreground/10 p-1 lg:self-end">
          {channels.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={c.id === active.id}
              onClick={() => setActive(c)}
              className={cn(
                "min-h-[2.5rem] rounded-full px-4 text-[0.9375rem] font-medium transition-colors",
                c.id === active.id ? "bg-background shadow-sm" : "hover:text-foreground/70"
              )}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>
      <Heatmap channel={active.id} className="mt-10" />
    </div>
  )
}
