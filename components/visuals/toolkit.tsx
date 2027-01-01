import { TraceBars } from "@/components/visuals/trace-bars"

const log = [
  ["message", "concert created"],
  ["severity", "info"],
  ["caller", "create_concert.go"],
  ["trace_id", "f891fd44c417fc7e…"],
]

const packages = [
  "trace",
  "logger",
  "errors",
  "retry",
  "lockmanager",
  "middleware",
  "validator",
  "config",
  "cache",
  "event",
  "serverutils",
  "sftp",
]

const panel = "rounded-[1.5rem] bg-white/[0.07] p-6 text-left sm:p-8"

/** What go-common gives a service: a trace, a log line and an error code, then every package by name. */
export function Toolkit() {
  return (
    <div className="mx-auto max-w-5xl px-5 pb-8 sm:px-10 sm:pb-12" aria-hidden>
      <div className="grid gap-4 md:grid-cols-[1.35fr_1fr]">
        <div className={`${panel} flex flex-col justify-center`}>
          <p className="mb-6 text-lg font-semibold">One request, step by step</p>
          <TraceBars />
        </div>
        <div className="hidden gap-4 md:grid">
          <div className={panel}>
            <p className="mb-3 text-lg font-semibold">Its log line</p>
            <dl className="grid gap-1.5 font-mono text-[0.8125rem]">
              {log.map(([key, value]) => (
                <div key={key} className="flex gap-3">
                  <dt className="w-[4.75rem] shrink-0 text-white/60">{key}</dt>
                  <dd className="truncate">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className={`${panel} flex flex-col justify-center gap-2 lg:flex-row lg:items-center lg:justify-between lg:gap-4`}>
            <p className="text-lg font-semibold leading-snug">
              User not found
              <span className="block text-base font-normal text-white/70">HTTP 404</span>
            </p>
            <p className="text-4xl font-semibold tabular-nums tracking-tight text-[#7fe0e0] lg:text-5xl">402001</p>
          </div>
        </div>
      </div>
      <ul className="mx-auto mt-6 flex max-w-2xl flex-wrap justify-center gap-2">
        {packages.map((name) => (
          <li key={name} className="rounded-full bg-white/[0.1] px-3.5 py-1.5 text-sm font-medium">
            {name}
          </li>
        ))}
      </ul>
    </div>
  )
}
