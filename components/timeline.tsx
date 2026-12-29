import Link from "next/link"
import { education, jobs } from "@/lib/site"
import { cn } from "@/lib/utils"

const FIRST_YEAR = 2018
const today = new Date()
const now = today.getFullYear() + today.getMonth() / 12
const LAST_YEAR = Math.floor(now) + 1
const years = Array.from({ length: LAST_YEAR - FIRST_YEAR }, (_, i) => FIRST_YEAR + i)
const percent = (year: number) => ((year - FIRST_YEAR) / (LAST_YEAR - FIRST_YEAR)) * 100

const masters = education[0]
const spans = [
  ...jobs.map((j) => ({
    key: j.id,
    hash: `#${j.id}`,
    label: j.company,
    period: j.period,
    start: j.start,
    end: j.end ?? now,
    study: false,
  })),
  {
    key: "msc",
    hash: "#education",
    label: "Master’s, Chulalongkorn",
    period: masters.period,
    start: masters.start!,
    end: masters.end!,
    study: true,
  },
].sort((a, b) => a.start - b.start)

/** `base` is the page that holds the details, when it is not this one. */
export function Timeline({ base = "" }: { base?: string }) {
  return (
    <div className="tile p-6 sm:p-10">
      <div className="lg:grid lg:grid-cols-[16rem_1fr]">
        <div aria-hidden className="relative h-7 text-sm tabular-nums text-muted-foreground lg:col-start-2">
          {years.map((y) => (
            <span key={y} className="absolute" style={{ left: `${percent(y)}%` }}>
              <span className="sm:hidden">’{String(y).slice(2)}</span>
              <span className="hidden sm:inline">{y}</span>
            </span>
          ))}
        </div>
      </div>
      <ul>
        {spans.map((s) => (
          <li key={s.key}>
            <Link href={base + s.hash} className="group block py-3.5 lg:grid lg:grid-cols-[16rem_1fr] lg:items-center">
              <span className="block">
                <span className="font-semibold group-hover:text-primary">{s.label}</span>
                <span className="block text-[0.9375rem] text-muted-foreground">{s.period}</span>
              </span>
              <span aria-hidden className="mt-2 block h-6 rounded-full bg-foreground/[0.06] lg:mt-0 lg:h-9">
                <span
                  className={cn(
                    "block h-full rounded-full transition-[filter] group-hover:brightness-110",
                    s.study ? "bg-[#1fae9b]" : "bg-primary"
                  )}
                  style={{ marginLeft: `${percent(s.start)}%`, width: `${percent(s.end) - percent(s.start)}%` }}
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
