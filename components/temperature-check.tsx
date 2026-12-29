"use client"

import { useState } from "react"
import { Check, TriangleAlert } from "lucide-react"
import { Range } from "@/components/modbus-builder"
import { ThermalPerson } from "@/components/visuals/thermal-person"
import { bodyTemperature } from "@/lib/thermal"

/** A common limit at building entrances during the pandemic. The library itself only returns the temperature. */
const FEVER = 37.5

export function TemperatureCheck() {
  const [face, setFace] = useState(33.4)
  const [room, setRoom] = useState(24.8)
  const body = Math.round(bodyTemperature(face, room) * 10) / 10
  const fever = body >= FEVER

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="relative min-h-[29rem] overflow-hidden rounded-[1.75rem] bg-[#0d0726] text-white">
        <ThermalPerson className="absolute inset-0 h-full w-full" />
        <div
          role="status"
          className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-2xl bg-black/70 p-5 backdrop-blur-md sm:inset-x-6 sm:bottom-6"
        >
          <span>
            <span className="block text-sm text-white/80">Body temperature</span>
            <span className="text-4xl font-semibold tabular-nums tracking-tight">{body.toFixed(1)} °C</span>
          </span>
          <span className="flex items-center gap-2 text-right font-medium leading-tight">
            {fever ? "Check again" : "Checked in"}
            <span className={`flex h-9 w-9 items-center justify-center rounded-full text-black ${fever ? "bg-[#ffb340]" : "bg-[#5fdc84]"}`}>
              {fever ? <TriangleAlert className="h-5 w-5" aria-hidden /> : <Check className="h-5 w-5" strokeWidth={3} aria-hidden />}
            </span>
          </span>
        </div>
      </div>
      <div className="tile flex flex-col justify-center gap-8 p-7 sm:p-10">
        <Range label="Sensor reads the face at" min={31} max={36} step={0.1} value={face} text={`${face.toFixed(1)} °C`} onChange={setFace} />
        <Range label="Room temperature" min={20} max={31} step={0.1} value={room} text={`${room.toFixed(1)} °C`} onChange={setRoom} />
        <p className="text-muted-foreground">
          Skin is cooler than the body, and a cold room makes it cooler still. Lower the room temperature and the
          correction grows.
        </p>
      </div>
    </div>
  )
}
