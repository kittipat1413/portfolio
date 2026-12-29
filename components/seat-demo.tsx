"use client"

import { useEffect, useState } from "react"
import { Check, Clock, Minus, X } from "lucide-react"
import { SeatPhone, userColor } from "@/components/visuals/phone"
import {
  advance,
  createState,
  hasHeldSeat,
  isHeld,
  isRacing,
  passTime,
  setRedis,
  startRace,
  type DemoState,
  type SessionId,
  type StepKey,
} from "@/lib/seat-demo"
import { phoneStatus } from "@/lib/seat-status"
import { cn } from "@/lib/utils"

const STEP_MS = 700
/** Five simulated minutes pass in 20 seconds. */
const CLOCK_SPEED = 15
const CLOCK_MS = 100

const STEPS: { key: StepKey; label: string }[] = [
  { key: "redis", label: "Lock in Redis" },
  { key: "row", label: "Lock the database row" },
  { key: "check", label: "Is the seat free?" },
  { key: "write", label: "Save the reservation" },
  { key: "finish", label: "Commit" },
]
const USERS = ["A", "B"] as const
const icons = { ok: Check, rejected: X, waiting: Clock, skipped: Minus }

export function SeatDemo() {
  const [state, setState] = useState<DemoState>(createState)
  const racing = isRacing(state)
  const held = hasHeldSeat(state)

  useEffect(() => {
    if (!racing) return
    const timer = setInterval(() => setState(advance), STEP_MS)
    return () => clearInterval(timer)
  }, [racing])

  // The countdown pauses during a race so it is easy to follow both.
  useEffect(() => {
    if (racing || !held) return
    const timer = setInterval(() => setState((s) => passTime(s, CLOCK_MS * CLOCK_SPEED)), CLOCK_MS)
    return () => clearInterval(timer)
  }, [racing, held])

  function pick(seatId: string) {
    if (racing) return
    // Either request can reach the server first, whichever phone was tapped.
    const order: SessionId[] = Math.random() < 0.5 ? ["A", "B"] : ["B", "A"]
    setState((s) => advance(startRace(s, seatId, order)))
  }

  function pickForMe() {
    const free = Object.values(state.seats).filter((s) => s.status === "available")
    pick(free[Math.floor(Math.random() * free.length)]?.id ?? "A5")
  }

  const seatId = state.requests[0]?.seatId
  const phone = (user: SessionId) => ({
    user,
    state,
    status: phoneStatus(state, user),
    asking: racing ? seatId : undefined,
    onPick: pick,
  })

  return (
    <div className="grid grid-cols-2 items-center gap-x-3 gap-y-6 sm:gap-x-8 lg:grid-cols-[18rem_minmax(0,1fr)_18rem] lg:gap-x-10">
      <SeatPhone {...phone("A")} className="demo-phone" />
      <SeatPhone {...phone("B")} className="demo-phone justify-self-end lg:order-3" />

      <div className="col-span-2 rounded-[1.75rem] bg-background p-6 sm:p-8 lg:order-2 lg:col-span-1">
        <p role="status" className="min-h-[3.6rem] text-xl font-semibold leading-snug tracking-tight sm:text-2xl sm:leading-snug">
          {summary(state)}
        </p>

        <div className="mt-5 grid grid-cols-[1fr_2.75rem_2.75rem] items-center border-b pb-3 text-sm text-muted-foreground">
          <span>On the server</span>
          {USERS.map((u) => (
            <span
              key={u}
              className={cn("mx-auto flex h-7 w-7 items-center justify-center rounded-full font-semibold", userColor[u])}
            >
              {u}
            </span>
          ))}
        </div>
        <ol>
          {STEPS.map(({ key, label }) => (
            <li key={key} className="grid grid-cols-[1fr_2.75rem_2.75rem] items-center py-2.5">
              <span className="font-medium">{label}</span>
              {USERS.map((u) => (
                <StepMark key={u} state={state} user={u} stepKey={key} />
              ))}
            </li>
          ))}
        </ol>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t pt-6">
          <button type="button" className="btn btn-primary" aria-disabled={racing} onClick={pickForMe}>
            Pick a seat for me
          </button>
          <button
            type="button"
            role="switch"
            aria-checked={state.redisUp}
            aria-disabled={racing}
            onClick={() => setState((s) => setRedis(s, !s.redisUp))}
            className="inline-flex min-h-[2.75rem] items-center gap-3 rounded-full font-medium"
          >
            Redis
            <span
              aria-hidden
              className={cn("relative h-8 w-[3.25rem] rounded-full transition-colors", state.redisUp ? "bg-[#2fb457]" : "bg-input")}
            >
              <span
                className={cn(
                  "absolute left-0.5 top-0.5 h-7 w-7 rounded-full bg-white shadow transition-transform",
                  state.redisUp && "translate-x-5"
                )}
              />
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}

function StepMark({ state, user, stepKey }: { state: DemoState; user: SessionId; stepKey: StepKey }) {
  const step = state.requests.find((r) => r.session === user)?.steps.find((s) => s.key === stepKey)
  if (!step) {
    return (
      <span className="flex h-7 items-center justify-center">
        <span className="h-1.5 w-1.5 rounded-full bg-input" />
      </span>
    )
  }
  const Icon = icons[step.status]
  return (
    <span className="flex h-7 items-center justify-center" title={step.detail}>
      <span
        className={cn(
          "flex h-7 w-7 items-center justify-center rounded-full",
          step.status === "ok" && userColor[user],
          step.status === "rejected" && "bg-destructive text-destructive-foreground",
          (step.status === "waiting" || step.status === "skipped") && "bg-muted text-muted-foreground"
        )}
      >
        <Icon className="h-4 w-4" strokeWidth={2.75} aria-hidden />
      </span>
      <span className="sr-only">
        Person {user}: {step.detail}
      </span>
    </span>
  )
}

/** One plain sentence about what is happening and why. */
function summary(state: DemoState): string {
  const { requests, seats, now, redisUp } = state
  if (requests.length === 0) {
    return redisUp
      ? "Tap a seat on either phone. The other phone goes for the same one."
      : "Redis is off. Tap a seat: the database now has to stop the second person."
  }
  const seat = seats[requests[0].seatId]
  if (isRacing(state)) return `Both phones ask for ${seat.id} at the same moment.`

  const winner = requests.find((r) => r.outcome === "reserved")
  if (winner) {
    if (!isHeld(seat, now)) return `Nobody paid in time, so ${seat.id} is back on sale.`
    const loser = requests.find((r) => r !== winner)!
    const stoppedBy = loser.steps[loser.steps.length - 1].key === "redis" ? "Redis" : "the database"
    return `${winner.session} got ${seat.id}. ${loser.session} was stopped by ${stoppedBy}.`
  }
  if (seat.status === "booked") return `${seat.id} is already sold, so both get a no.`
  return isHeld(seat, now) ? `${seat.lockedBy} is still holding ${seat.id}, so both get a no.` : `${seat.id} is back on sale.`
}
