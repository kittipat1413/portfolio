"use client"

import { useState } from "react"
import { hex, readRequest } from "@/lib/modbus"

export function Range({
  label,
  value,
  text,
  onChange,
  ...input
}: { label: string; value: number; text?: string; min: number; max: number; step?: number; onChange: (v: number) => void }) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-4 font-medium">
        {label}
        <span className="text-xl font-semibold tabular-nums">{text ?? value}</span>
      </span>
      <input
        type="range"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 h-8 w-full cursor-pointer accent-primary"
        {...input}
      />
    </label>
  )
}

export function ModbusBuilder() {
  const [meter, setMeter] = useState(1)
  const [register, setRegister] = useState(0)
  const [count, setCount] = useState(3)
  const b = readRequest(meter, register, count).map(hex)

  const parts = [
    { bytes: b[0], label: `Meter ${meter}` },
    { bytes: b[1], label: "Read values" },
    { bytes: `${b[2]} ${b[3]}`, label: `From register ${register}` },
    { bytes: `${b[4]} ${b[5]}`, label: count === 1 ? "One value" : `${count} values` },
    { bytes: `${b[6]} ${b[7]}`, label: "Checksum" },
  ]

  return (
    <div className="tile grid gap-10 p-6 sm:p-10 lg:grid-cols-[20rem_1fr] lg:items-center lg:gap-16">
      <div className="grid gap-6">
        <Range label="Which meter" min={1} max={32} value={meter} onChange={setMeter} />
        <Range label="Start at register" min={0} max={300} value={register} onChange={setRegister} />
        <Range label="How many values" min={1} max={12} value={count} onChange={setCount} />
      </div>
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-6">
        {parts.map((p, i) => (
          <div
            key={i}
            className={`flex flex-col-reverse justify-end rounded-2xl bg-background p-5 ${i < 2 ? "sm:col-span-3" : "sm:col-span-2"} ${i === 4 ? "col-span-2" : ""}`}
          >
            <dt className="mt-1 text-[0.9375rem] text-muted-foreground">{p.label}</dt>
            <dd className="font-mono text-3xl font-semibold sm:text-4xl">{p.bytes}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
