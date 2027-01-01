import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Esp8266, PowerMeter } from "@/components/visuals/hardware"
import { Heatmap } from "@/components/visuals/heatmap"
import { SeatPhone } from "@/components/visuals/phone"
import { ThermalPerson } from "@/components/visuals/thermal-person"
import { Toolkit } from "@/components/visuals/toolkit"
import { advance, createState, isRacing, startRace } from "@/lib/seat-demo"
import { phoneStatus } from "@/lib/seat-status"
import { projects, type ProjectSlug } from "@/lib/site"
import { cn } from "@/lib/utils"

function finishedRace() {
  let state = startRace(createState(), "B5", ["A", "B"])
  while (isRacing(state)) state = advance(state)
  return state
}
const race = finishedRace()

const art: Record<ProjectSlug, React.ReactNode> = {
  "go-common": <Toolkit />,
  "ticket-reservation": (
    <div className="flex h-full items-start justify-center gap-4 sm:gap-6" aria-hidden>
      <SeatPhone small user="A" state={race} status={phoneStatus(race, "A")} className="w-[10rem] sm:w-[11.5rem] md:w-[9.25rem] lg:w-[11.5rem]" />
      <SeatPhone small user="B" state={race} status={phoneStatus(race, "B")} className="mt-8 w-[10rem] sm:w-[11.5rem] md:w-[9.25rem] lg:w-[11.5rem]" />
    </div>
  ),
  "esp8266-modbus": (
    <div className="relative mx-auto h-full w-full max-w-md">
      <PowerMeter className="absolute bottom-10 left-[6%] w-[50%] drop-shadow-2xl" />
      <Esp8266 className="absolute bottom-16 right-[5%] w-[40%] -rotate-6 drop-shadow-2xl" />
    </div>
  ),
  "omron-d6t": <ThermalPerson tall className="absolute inset-0 h-full w-full" />,
  "social-media-analytics": <Heatmap channel="facebook" labels={false} className="mx-auto w-[86%] pb-14" />,
}

const surface: Record<ProjectSlug, string> = {
  "go-common": "bg-[#0f2426] text-white md:col-span-2",
  "ticket-reservation": "bg-gradient-to-b from-[#ffe9d6] to-[#ffc9a3] text-[#1d1d1f]",
  "esp8266-modbus": "",
  "omron-d6t": "bg-[#0d0726] text-white",
  "social-media-analytics": "",
}

export function ProjectTiles({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {projects.map((p) => {
        const wide = p.slug === "go-common"
        return (
          <li key={p.slug} className={cn("tile rise group flex flex-col", surface[p.slug], !wide && "h-[34rem]")}>
            <div className="relative z-10 px-6 pt-11 text-center">
              <Heading className={wide ? "headline" : "text-[2rem] sm:text-4xl"}>
                <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 after:content-['']">
                  {p.title}
                </Link>
              </Heading>
              <p className="mx-auto mt-3 max-w-md text-lg leading-snug sm:text-xl sm:leading-snug">{p.text}</p>
              <p className="mt-4 inline-flex items-center gap-1.5 font-medium">
                <span className="underline-offset-4 group-hover:underline">{p.action}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </p>
            </div>
            <div
              className={cn(
                "pointer-events-none min-h-0 flex-1 transition-transform duration-700 ease-out group-hover:scale-[1.025]",
                wide ? "pt-9 sm:pt-12" : "mt-6 flex flex-col justify-end"
              )}
            >
              {art[p.slug]}
            </div>
          </li>
        )
      })}
    </ul>
  )
}
