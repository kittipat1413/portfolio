import { formatCountdown, isHeld, isRacing, type DemoState, type SessionId } from "./seat-demo.ts"

export type PhoneStatus = { title: string; detail: string; tone: "idle" | "busy" | "won" | "lost" }

/** What one person reads on their own phone. */
export function phoneStatus(state: DemoState, user: SessionId): PhoneStatus {
  const request = state.requests.find((r) => r.session === user)
  if (!request) return { title: "Tap any seat", detail: "Either phone works", tone: "idle" }

  const seat = state.seats[request.seatId]
  if (isRacing(state)) return { title: `Asking for ${seat.id}`, detail: "One moment…", tone: "busy" }
  if (seat.status === "booked") return { title: `${seat.id} is sold`, detail: "Try another seat", tone: "lost" }
  if (!isHeld(seat, state.now)) return { title: `${seat.id} is free again`, detail: "Tap any seat", tone: "idle" }
  if (seat.lockedBy === user) {
    return { title: `${seat.id} is yours`, detail: `Pay within ${formatCountdown(seat.lockedUntil! - state.now)}`, tone: "won" }
  }
  return { title: `${seat.id} was just taken`, detail: "Try another seat", tone: "lost" }
}
