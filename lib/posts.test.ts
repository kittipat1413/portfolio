import assert from "node:assert/strict"
import { test } from "node:test"
import { newest } from "./posts.ts"

const post = (url: string, date: string, title = "T") => ({ url, date, title })

test("newest first, limited, and without repeats", () => {
  const result = newest(
    [
      post("https://dev.to/a", "2026-01-01"),
      post("https://medium.com/b?source=rss", "2026-03-01 05:47:38"),
      post("https://medium.com/b", "2026-03-01"),
      post("https://dev.to/c", "2026-02-01T10:00:00Z"),
    ],
    2
  )
  assert.deepEqual(result.map((p) => [p.url, p.date]), [
    ["https://medium.com/b", "2026-03-01"],
    ["https://dev.to/c", "2026-02-01"],
  ])
})

test("ignores entries with an unexpected link, date or title", () => {
  const bad = [
    post("javascript:alert(1)", "2026-01-01"),
    post("https://dev.to.evil.example/x", "2026-01-01"),
    post("https://dev.to/a", "undefined"),
    post("https://dev.to/b", "2026-01-01", ""),
  ]
  assert.deepEqual(newest(bad, 5), [])
})
