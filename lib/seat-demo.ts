/**
 * Browser simulation of the seat reservation flow in
 * https://github.com/kittipat1413/ticket-reservation
 * (internal/usecase/seat/reserve_seat.go).
 *
 * Everything here is pure: the UI decides when time passes, and these functions
 * decide what happens. Two users ask for one seat, and one `advance` call moves
 * each request forward by one step. Requests are handled in arrival order inside
 * a step, the same way Redis runs commands one at a time.
 */

export type SessionId = "A" | "B"
export type SeatStatus = "available" | "pending" | "booked"
export type StepKey = "redis" | "row" | "check" | "write" | "finish"
export type StepStatus = "ok" | "rejected" | "waiting" | "skipped"
export type Outcome = "reserved" | "locked" | "booked"

export interface Seat {
  id: string
  status: SeatStatus
  lockedBy: SessionId | null
  lockedUntil: number | null
}

export interface Step {
  key: StepKey
  status: StepStatus
  detail: string
  /** First and last tick this step was active, both inclusive. */
  start: number
  end: number
}

export interface SeatRequest {
  session: SessionId
  seatId: string
  next: StepKey | null
  holdsRedisLock: boolean
  steps: Step[]
  outcome: Outcome | null
}

export interface DemoState {
  /** Simulated clock, in milliseconds. */
  now: number
  tick: number
  redisUp: boolean
  seats: Record<string, Seat>
  redisLocks: Record<string, { session: SessionId; expiresAt: number }>
  rowLocks: Record<string, SessionId>
  requests: SeatRequest[]
}

/** Same default as SEAT_LOCK_TTL in the real service. */
export const LOCK_TTL_MS = 300_000

/** The longest race: the second user waits for the first one's transaction. */
export const MAX_TICKS = 6

export const ROWS = ["A", "B", "C", "D"] as const
export const SEATS_PER_ROW = 8
const BOOKED_SEATS = ["A3", "A4", "B6", "C1", "C2", "D7"]

export function createState(): DemoState {
  const seats: Record<string, Seat> = {}
  for (const row of ROWS) {
    for (let n = 1; n <= SEATS_PER_ROW; n++) {
      const id = `${row}${n}`
      seats[id] = {
        id,
        status: BOOKED_SEATS.includes(id) ? "booked" : "available",
        lockedBy: null,
        lockedUntil: null,
      }
    }
  }
  return { now: 0, tick: 0, redisUp: true, seats, redisLocks: {}, rowLocks: {}, requests: [] }
}

/** Mirrors Seat.IsLocked: a pending seat only counts while its time is left. */
export function isHeld(seat: Seat, now: number): boolean {
  return seat.status === "pending" && seat.lockedUntil !== null && now < seat.lockedUntil
}

export function isRacing(state: DemoState): boolean {
  return state.requests.some((r) => r.outcome === null)
}

export function hasHeldSeat(state: DemoState): boolean {
  return Object.values(state.seats).some((s) => isHeld(s, state.now))
}

export function startRace(state: DemoState, seatId: string, order: SessionId[]): DemoState {
  if (isRacing(state) || !state.seats[seatId]) return state
  return {
    ...state,
    tick: 0,
    requests: order.map((session) => ({
      session,
      seatId,
      next: "redis",
      holdsRedisLock: false,
      steps: [],
      outcome: null,
    })),
  }
}

/** Stopping Redis also drops its locks, as a restart without persistence would. */
export function setRedis(state: DemoState, up: boolean): DemoState {
  if (isRacing(state)) return state
  return { ...state, redisUp: up, redisLocks: up ? state.redisLocks : {} }
}

/** Moves the clock and releases everything that has expired. */
export function passTime(state: DemoState, ms: number): DemoState {
  const now = state.now + ms
  const seats = { ...state.seats }
  for (const seat of Object.values(seats)) {
    if (seat.status === "pending" && !isHeld(seat, now)) {
      seats[seat.id] = { ...seat, status: "available", lockedBy: null, lockedUntil: null }
    }
  }
  const redisLocks = Object.fromEntries(
    Object.entries(state.redisLocks).filter(([, lock]) => now < lock.expiresAt)
  )
  return { ...state, now, seats, redisLocks }
}

/** Moves every unfinished request forward by one step. */
export function advance(state: DemoState): DemoState {
  if (!isRacing(state)) return state
  const draft: DemoState = {
    ...state,
    tick: state.tick + 1,
    seats: { ...state.seats },
    redisLocks: { ...state.redisLocks },
    rowLocks: { ...state.rowLocks },
    requests: state.requests.map((r) => ({ ...r, steps: [...r.steps] })),
  }
  for (const request of draft.requests) {
    if (request.outcome === null) runStep(draft, request)
  }
  return draft
}

function record(state: DemoState, request: SeatRequest, key: StepKey, status: StepStatus, detail: string) {
  const last = request.steps[request.steps.length - 1]
  if (last?.key === key) {
    request.steps[request.steps.length - 1] = { ...last, status, detail, end: state.tick }
  } else {
    request.steps.push({ key, status, detail, start: state.tick, end: state.tick })
  }
}

function runStep(state: DemoState, request: SeatRequest) {
  const { seatId, session } = request
  const seat = state.seats[seatId]

  switch (request.next) {
    case "redis": {
      if (!state.redisUp) {
        record(state, request, "redis", "skipped", "Redis is down, so rely on the database")
        request.next = "row"
        return
      }
      if (state.redisLocks[seatId]) {
        record(state, request, "redis", "rejected", "Someone else already holds this seat")
        request.next = null
        request.outcome = "locked"
        return
      }
      state.redisLocks[seatId] = { session, expiresAt: state.now + LOCK_TTL_MS }
      request.holdsRedisLock = true
      record(state, request, "redis", "ok", "Got the lock for 5 minutes")
      request.next = "row"
      return
    }

    case "row": {
      const holder = state.rowLocks[seatId]
      if (holder && holder !== session) {
        record(state, request, "row", "waiting", `Waiting for User ${holder} to finish`)
        return
      }
      state.rowLocks[seatId] = session
      const waited = request.steps[request.steps.length - 1]?.key === "row"
      record(state, request, "row", "ok", waited ? "Got the row after waiting" : "Got the row")
      request.next = "check"
      return
    }

    case "check": {
      if (seat.status === "booked") {
        record(state, request, "check", "rejected", "Already booked")
        fail(state, request, "booked")
        return
      }
      if (isHeld(seat, state.now) && seat.lockedBy !== session) {
        record(state, request, "check", "rejected", `Held by User ${seat.lockedBy}`)
        fail(state, request, "locked")
        return
      }
      record(state, request, "check", "ok", "Seat is free")
      request.next = "write"
      return
    }

    case "write": {
      record(state, request, "write", "ok", "Seat pending, reservation created")
      request.next = "finish"
      return
    }

    case "finish": {
      // Other transactions only see the new status once this one commits.
      state.seats[seatId] = {
        ...seat,
        status: "pending",
        lockedBy: session,
        lockedUntil: state.now + LOCK_TTL_MS,
      }
      delete state.rowLocks[seatId]
      record(state, request, "finish", "ok", "Committed")
      request.next = null
      request.outcome = "reserved"
      return
    }
  }
}

/** Rolls back, then releases the Redis lock so the seat is not stuck for 5 minutes. */
function fail(state: DemoState, request: SeatRequest, outcome: Outcome) {
  delete state.rowLocks[request.seatId]
  if (request.holdsRedisLock) {
    delete state.redisLocks[request.seatId]
    request.holdsRedisLock = false
  }
  request.next = null
  request.outcome = outcome
}

export function formatCountdown(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000))
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`
}
