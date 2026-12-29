import assert from "node:assert/strict"
import { test } from "node:test"
import { LOCK_TTL_MS, advance, createState, isRacing, passTime, startRace } from "./seat-demo.ts"
import { phoneStatus } from "./seat-status.ts"

function race(seat: string) {
  let s = startRace(createState(), seat, ["B", "A"])
  while (isRacing(s)) s = advance(s)
  return s
}

test("one phone wins and the other is told so", () => {
  const s = race("B5")
  assert.deepEqual(phoneStatus(s, "B"), { title: "B5 is yours", detail: "Pay within 5:00", tone: "won" })
  assert.equal(phoneStatus(s, "A").title, "B5 was just taken")
})

test("both phones are told when a seat is sold or comes back", () => {
  const sold = race("A3")
  assert.equal(phoneStatus(sold, "A").title, "A3 is sold")
  assert.equal(phoneStatus(sold, "B").title, "A3 is sold")
  const back = passTime(race("B5"), LOCK_TTL_MS)
  assert.equal(phoneStatus(back, "A").title, "B5 is free again")
})
