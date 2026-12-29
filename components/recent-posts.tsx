"use client"

import { useEffect, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { fetchPosts, newest } from "@/lib/posts"
import { recentPosts } from "@/lib/site"

const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })

export function RecentPosts() {
  const [posts, setPosts] = useState(recentPosts)

  useEffect(() => {
    const controller = new AbortController()
    fetchPosts(controller.signal).then((live) => {
      if (!controller.signal.aborted) setPosts(newest([...recentPosts, ...live], 3))
    })
    return () => controller.abort()
  }, [])

  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {posts.map((p) => (
        <li key={p.url}>
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="tile group flex h-full min-h-[14rem] flex-col justify-between gap-8 p-7 transition-colors hover:bg-muted"
          >
            <span className="text-2xl font-semibold leading-snug tracking-tight">{p.title}</span>
            <span className="flex items-center justify-between text-muted-foreground">
              <time dateTime={p.date}>{formatDate(p.date)}</time>
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
