"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { Segmented } from "@/components/segmented"

const guide = (name: string) => `https://github.com/kittipat1413/ticket-reservation/blob/main/docs/${name}.md`

type View = {
  tab: string
  text: string
  image: { src: string; width: number; height: number }
  alt: string
  guide?: string
  /** The image is from Datadog's documentation, so it needs a credit and the licence. */
  fromDatadog?: boolean
}

const views: View[] = [
  {
    tab: "Datadog",
    text: "Traffic, errors and response times of one service on one screen. Shown with Datadog’s own demo shop.",
    image: { src: "/traces/datadog-service.png", width: 2000, height: 1009 },
    alt: "Datadog service page of a demo shop, with charts for requests, errors and latency",
    fromDatadog: true,
  },
  {
    tab: "Datadog trace",
    text: "One checkout in the demo shop, 600 ms across several services. Updating rewards takes 237 ms, so look there first.",
    image: { src: "/traces/datadog-trace.png", width: 2000, height: 718 },
    alt: "Datadog flame chart of one checkout request that takes 600 ms",
    fromDatadog: true,
  },
  {
    tab: "Uptrace",
    text: "The example service, Ticket Reservation, creating a concert. Opening the database connection took 13.2 of the 21.4 ms.",
    image: { src: "/traces/uptrace.png", width: 1839, height: 250 },
    alt: "Uptrace view with four steps, the longest is db.Connect at 13.2 ms",
    guide: guide("uptrace"),
  },
  {
    tab: "Jaeger",
    text: "The same example on a laptop, no account needed. Listing concerts runs two queries, one after the other.",
    image: { src: "/traces/jaeger.png", width: 1237, height: 116 },
    alt: "Jaeger view with two database queries of 5.91 ms and 3.58 ms",
    guide: guide("jaeger"),
  },
]

export function TraceViewer() {
  const [active, setActive] = useState(0)
  const view = views[active]
  return (
    <div className="tile px-4 pb-6 pt-5 sm:px-8 sm:pb-9 sm:pt-8">
      <div className="flex justify-center">
        <Segmented
          label="Tracing tool"
          options={views.map((v) => v.tab)}
          active={active}
          onChange={setActive}
          buttonClassName="sm:px-5"
        />
      </div>
      <p aria-live="polite" className="mx-auto mt-6 min-h-[5.5rem] max-w-2xl text-center text-lg leading-snug sm:min-h-[3.5rem]">
        {view.text}{" "}
        {view.guide && (
          <a href={view.guide} target="_blank" rel="noopener noreferrer" className="text-link whitespace-nowrap">
            Setup guide
            <ArrowUpRight className="ml-0.5 inline h-4 w-4" aria-hidden />
          </a>
        )}
      </p>
      <div className="mt-6 flex items-center overflow-x-auto rounded-2xl bg-white shadow-lg lg:min-h-[24rem]">
        <Image key={view.image.src} {...view.image} alt={view.alt} className="h-auto w-full min-w-[46rem]" />
      </div>
      {view.fromDatadog && (
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Image from the{" "}
          <a href="https://github.com/DataDog/documentation" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-foreground">
            Datadog documentation
          </a>
          , © Datadog,{" "}
          <a href="/traces/datadog-license.txt" className="underline underline-offset-4 hover:text-foreground">
            license
          </a>
        </p>
      )}
    </div>
  )
}
