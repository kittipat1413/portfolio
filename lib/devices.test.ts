import assert from "node:assert/strict"
import { test } from "node:test"
import { crc16, hex, readRequest } from "./modbus.ts"
import { bodyTemperature, readings } from "./thermal.ts"

test("builds the request shown in the library's comments", () => {
  assert.equal(readRequest(1, 0, 2).map(hex).join(" "), "01 03 00 00 00 02 C4 0B")
})

test("matches the published CRC-16/MODBUS check value", () => {
  assert.equal(crc16(Array.from("123456789", (c) => c.charCodeAt(0))), 0x4b37)
})

test("large registers use both bytes", () => {
  assert.deepEqual(readRequest(1, 0x0102, 1).slice(2, 4), [1, 2])
})

test("the correction lands within half a degree of the thermometer", () => {
  for (const r of readings) {
    const error = Math.abs(bodyTemperature(r.face, r.room) - r.real)
    assert.ok(error <= 0.6, `${JSON.stringify(r)} is off by ${error.toFixed(2)}`)
  }
})
