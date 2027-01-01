import Link from "next/link"
import { education, jobs } from "@/lib/site"
import { cn } from "@/lib/utils"

const today = new Date()
const now = today.getFullYear() + today.getMonth() / 12
const career = [...jobs].sort((a, b) => a.start - b.start)
const first = career[0].start
const percent = (year: number) => ((year - first) / (now - first)) * 100

const masters = education[0]
// Each job is a little stronger than the one before. The current one is solid.
const tints = ["bg-primary/[0.12]", "bg-primary/[0.18]", "bg-primary/[0.24]", "bg-primary/[0.3]"]

/** One unbroken line of work. `base` is the page that holds the details, when it is not this one. */
export function Timeline({ base = "" }: { base?: string }) {
  return (
    <div className="tile p-6 sm:p-10">
      <p className="mb-7 text-2xl font-semibold leading-snug tracking-tight sm:mb-9 sm:text-3xl">
        {Math.floor(now - first)}+ years, from connected devices to leading a squad.
      </p>
      <ol className="flex flex-col gap-1 lg:flex-row">
        {career.map((job, i) => {
          const current = !job.end
          return (
            <li key={job.id} className="min-w-0 lg:basis-0" style={{ flexGrow: (job.end ?? now) - job.start }}>
              <Link href={`${base}#${job.id}`} className="group block">
                <span
                  className={cn(
                    "flex items-center justify-between gap-4 rounded-md px-5 py-4 transition-[filter] group-hover:brightness-110 lg:h-36 lg:flex-col lg:items-start lg:justify-end lg:gap-0 lg:px-4",
                    i === 0 && "rounded-t-2xl lg:rounded-l-2xl lg:rounded-r-md",
                    i === career.length - 1 && "rounded-b-2xl lg:rounded-l-md lg:rounded-r-2xl",
                    current ? "bg-primary text-primary-foreground" : tints[i]
                  )}
                >
                  <span className="min-w-0">
                    <span className="block text-lg font-semibold leading-snug">{job.short}</span>
                    <span className="mt-0.5 block text-[0.9375rem] leading-snug">{job.role}</span>
                  </span>
                  <span className="shrink-0 text-right text-sm tabular-nums lg:hidden">
                    {job.period.split(" – ").map((date, n) => (
                      <span key={date} className="block">
                        {n === 1 && <span className="sr-only">to </span>}
                        {date}
                      </span>
                    ))}
                  </span>
                </span>
                <span aria-hidden className="mt-2.5 hidden justify-between text-sm tabular-nums text-muted-foreground lg:flex">
                  <span>{job.period.split(" – ")[0]}</span>
                  {current && <span>Now</span>}
                </span>
              </Link>
            </li>
          )
        })}
      </ol>
      <Link href={`${base}#education`} className="group mt-6 block lg:mt-7">
        <span
          aria-hidden
          className="hidden h-2 rounded-full bg-[#1fae9b] lg:block"
          style={{ marginLeft: `${percent(masters.start!)}%`, width: `${percent(masters.end!) - percent(masters.start!)}%` }}
        />
        <span
          className="block text-[0.9375rem] leading-snug lg:ml-[var(--from)] lg:mt-2.5"
          style={{ "--from": `${percent(masters.start!)}%` } as React.CSSProperties}
        >
          <span className="font-semibold group-hover:text-primary">Master’s in data science</span>{" "}
          <span className="text-muted-foreground">alongside work, {masters.period}</span>
        </span>
      </Link>
    </div>
  )
}
