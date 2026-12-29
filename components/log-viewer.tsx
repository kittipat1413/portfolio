"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

type Field = { key: string; value: string; yours?: boolean }

/** Field names and their order come from go-common's StructuredJSONFormatter. The values are examples. */
const logs: { tab: string; call: string; fields: Field[] }[] = [
  {
    tab: "Info",
    call: `log.Info(ctx, "seat reserved",
  logger.Fields{
    "seat": "B5",
  })`,
    fields: [
      { key: "caller", value: `{
    "file": "reserve_seat.go:84",
    "function": "seat.Reserve"
  }` },
      { key: "environment", value: `"production"` },
      { key: "message", value: `"seat reserved"`, yours: true },
      { key: "seat", value: `"B5"`, yours: true },
      { key: "service_name", value: `"ticket-reservation"` },
      { key: "severity", value: `"info"` },
      { key: "span_id", value: `"94e92f0e1b8532e6"` },
      { key: "timestamp", value: `"2026-01-10T19:30:21+07:00"` },
      { key: "trace_id", value: `"f891fd44c417fc7efa297e6a18ddf0cf"` },
    ],
  },
  {
    tab: "Error",
    call: `log.Error(ctx, "cannot save seat", err,
  logger.Fields{
    "seat": "B5",
  })`,
    fields: [
      { key: "caller", value: `{
    "file": "reserve_seat.go:91",
    "function": "seat.Reserve"
  }` },
      { key: "environment", value: `"production"` },
      { key: "error", value: `"connection refused"`, yours: true },
      { key: "message", value: `"cannot save seat"`, yours: true },
      { key: "seat", value: `"B5"`, yours: true },
      { key: "service_name", value: `"ticket-reservation"` },
      { key: "severity", value: `"error"` },
      { key: "span_id", value: `"2c1d7be0a94f3e58"` },
      { key: "stack_trace", value: `"goroutine 41 [running]: ..."` },
      { key: "timestamp", value: `"2026-01-10T19:30:24+07:00"` },
      { key: "trace_id", value: `"0b6a3e1f97c24d58a1e0c7d2f4b8693a"` },
    ],
  },
]

const added = [
  { question: "When?", answer: "The time, down to the time zone" },
  { question: "Where?", answer: "Service, file, line and function" },
  { question: "Which request?", answer: "The trace ID, taken from the context" },
]

const mono = "overflow-x-auto font-mono text-[0.8125rem] leading-7 sm:text-[0.9375rem] sm:leading-8"

export function LogViewer() {
  const [active, setActive] = useState(0)
  const log = logs[active]
  return (
    <div className="tile px-4 pb-4 pt-5 sm:px-8 sm:pb-8 sm:pt-8">
      <div className="flex justify-center">
        <div role="group" aria-label="Log level" className="flex gap-1 rounded-full bg-foreground/10 p-1">
          {logs.map((l, i) => (
            <button
              key={l.tab}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={cn(
                "min-h-[2.5rem] rounded-full px-6 text-[0.9375rem] font-medium transition-colors",
                i === active ? "bg-background shadow-sm" : "hover:text-foreground/70"
              )}
            >
              {l.tab}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="flex flex-col rounded-2xl bg-background p-5 sm:p-7">
          <h3 className="flex items-center gap-2.5 text-lg">
            <span aria-hidden className="h-3 w-3 rounded-full bg-[#e8892b]" />
            You write
          </h3>
          <pre tabIndex={0} aria-label="The logging call" className={cn(mono, "mt-4")}>
            <code>{log.call}</code>
          </pre>
          <dl className="mt-6 grid gap-4 border-t pt-6 lg:mt-auto">
            {added.map((a) => (
              <div key={a.question}>
                <dt className="font-semibold">{a.question}</dt>
                <dd className="text-[0.9375rem] text-muted-foreground">{a.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="rounded-2xl bg-[#1b1c20] p-5 text-[#f1f1f4] dark:bg-black sm:p-7 lg:min-h-[36rem]">
          <h3 className="flex items-center gap-2.5 text-lg">
            <span aria-hidden className="h-3 w-3 rounded-full bg-[#6cc7cb]" />
            go-common adds the rest
          </h3>
          <pre tabIndex={0} aria-label="The JSON log" className={cn(mono, "mt-4")}>
            <code>
              {"{\n"}
              {log.fields.map((f, i) => (
                <span key={f.key}>
                  {"  "}
                  <span className={f.yours ? "text-[#ffb163]" : "text-[#7fd6da]"}>{`"${f.key}"`}</span>
                  {`: ${f.value}${i < log.fields.length - 1 ? "," : ""}\n`}
                </span>
              ))}
              {"}"}
            </code>
          </pre>
        </div>
      </div>
    </div>
  )
}
