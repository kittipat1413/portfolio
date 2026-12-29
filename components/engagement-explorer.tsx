"use client"

import { useState } from "react"
import { Segmented } from "@/components/segmented"
import { Heatmap, type Channel } from "@/components/visuals/heatmap"

/** Peaks from datasets/df_day_vs_time.csv in the project repository. */
const channels: { id: Channel; name: string; peak: string }[] = [
  { id: "facebook", name: "Facebook", peak: "Thursday at 19:00" },
  { id: "instagram", name: "Instagram", peak: "Friday at 11:00" },
  { id: "twitter", name: "Twitter", peak: "Friday at 19:00" },
  { id: "youtube", name: "YouTube", peak: "Friday at 17:00" },
]

export function EngagementExplorer() {
  const [active, setActive] = useState(0)
  const channel = channels[active]
  return (
    <div className="tile p-5 sm:p-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <p aria-live="polite" className="text-2xl font-semibold leading-tight tracking-tight sm:text-4xl">
          {channel.name} is busiest on <br className="hidden sm:block" />
          {channel.peak}.
        </p>
        <Segmented
          label="Platform"
          options={channels.map((c) => c.name)}
          active={active}
          onChange={setActive}
          className="self-start lg:self-end"
        />
      </div>
      <Heatmap channel={channel.id} className="mt-10" />
    </div>
  )
}
