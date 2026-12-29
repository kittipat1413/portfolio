import assert from "node:assert/strict"
import { test } from "node:test"
import {
  LOCK_TTL_MS,
  advance,
  createState,
  formatCountdown,
  hasHeldSeat,
  isRacing,
  passTime,
  setRedis,
  startRace,
  type DemoState,
  type SessionId,
} from "./seat-demo.ts"

/** The longest race: the second user waits for the first one's transaction. */
const MAX_STEPS = 6

function race(state: DemoState, seatId: string, order: SessionId[] = ["A", "B"]) {
  let next = startRace(state, seatId, order)
  for (let i = 0; isRacing(next); i++) {
    assert.ok(i < MAX_STEPS, "a race must finish within MAX_STEPS")
    next = advance(next)
  }
  return next
}

const outcomes = (s: DemoState) => Object.fromEntries(s.requests.map((r) => [r.session, r.outcome]))
const stepsOf = (s: DemoState, id: SessionId) => s.requests.find((r) => r.session === id)!.steps

test("whoever reaches Redis first gets the seat", () => {
  assert.deepEqual(outcomes(race(createState(), "A5", ["A", "B"])), { A: "reserved", B: "locked" })
  assert.deepEqual(outcomes(race(createState(), "A5", ["B", "A"])), { A: "locked", B: "reserved" })
})

test("the loser is stopped at Redis and never reaches the database", () => {
  const s = race(createState(), "A5")
  assert.deepEqual(stepsOf(s, "B").map((x) => [x.key, x.status]), [["redis", "rejected"]])
  assert.equal(s.seats.A5.lockedBy, "A")
})

test("with Redis down, the row lock still lets only one user through", () => {
  const s = race(setRedis(createState(), false), "A5")
  assert.deepEqual(outcomes(s), { A: "reserved", B: "locked" })
  assert.equal(stepsOf(s, "B").find((x) => x.key === "row")?.detail, "Got the row after waiting")
})

test("a booked seat is refused by the database and its Redis lock is released", () => {
  const s = race(createState(), "A3")
  assert.deepEqual(outcomes(s), { A: "booked", B: "locked" })
  assert.equal(s.redisLocks.A3, undefined)
  assert.equal(s.rowLocks.A3, undefined)
  assert.equal(s.seats.A3.status, "booked")
})

test("the hold expires after five minutes and the seat can be reserved again", () => {
  const held = race(createState(), "A5")
  const before = passTime(held, LOCK_TTL_MS - 1)
  assert.equal(before.seats.A5.status, "pending")
  const after = passTime(before, 1)
  assert.equal(after.seats.A5.status, "available")
  assert.equal(after.redisLocks.A5, undefined)
  assert.equal(hasHeldSeat(after), false)
  assert.deepEqual(outcomes(race(after, "A5", ["B", "A"])), { A: "locked", B: "reserved" })
})

test("a held seat refuses both users while Redis is up", () => {
  assert.deepEqual(outcomes(race(race(createState(), "A5"), "A5")), { A: "locked", B: "locked" })
})

test("after Redis restarts empty, the database still protects a held seat", () => {
  const held = race(createState(), "A5")
  const restarted = setRedis(setRedis(held, false), true)
  assert.deepEqual(restarted.redisLocks, {})
  const s = race(restarted, "A5", ["B", "A"])
  assert.equal(s.requests[0].outcome, "locked")
  assert.equal(s.seats.A5.lockedBy, "A")
})

test("a new race or a Redis change cannot interrupt a running race", () => {
  const running = advance(startRace(createState(), "A5", ["A", "B"]))
  assert.equal(startRace(running, "B1", ["A", "B"]), running)
  assert.equal(setRedis(running, false), running)
})

test("state is never mutated in place", () => {
  const start = createState()
  const copy = structuredClone(start)
  race(start, "A5")
  assert.deepEqual(start, copy)
})

test("two users never both get a seat, whatever happens around them", () => {
  let seed = 7
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647
  let state = createState()
  const ids = Object.keys(state.seats)
  for (let i = 0; i < 5000; i++) {
    if (random() < 0.2) state = setRedis(state, random() < 0.5)
    if (random() < 0.4) state = passTime(state, random() * LOCK_TTL_MS)
    const seatId = ids[Math.floor(random() * ids.length)]
    const owner = state.seats[seatId].lockedBy
    state = race(state, seatId, random() < 0.5 ? ["A", "B"] : ["B", "A"])
    const winners = state.requests.filter((r) => r.outcome === "reserved")
    assert.ok(winners.length <= 1)
    if (owner && winners.length) assert.equal(winners[0].session, owner, "a held seat cannot change hands")
    assert.deepEqual(state.rowLocks, {}, "no row lock may leak")
  }
})

test("countdown is readable", () => {
  assert.equal(formatCountdown(LOCK_TTL_MS), "5:00")
  assert.equal(formatCountdown(61_000), "1:01")
  assert.equal(formatCountdown(-5), "0:00")
})
