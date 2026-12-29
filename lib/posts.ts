import type { Post } from "./site"

type DatedPost = Required<Post>

const FEEDS = {
  devto: "https://dev.to/api/articles?username=kittipat1413&per_page=5",
  medium: "https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@kittipat_1413",
}

/** Joins lists of posts, drops repeats and anything malformed, and keeps the newest. */
export function newest(posts: DatedPost[], count: number): DatedPost[] {
  const byUrl = new Map<string, DatedPost>()
  for (const post of posts) {
    const url = String(post.url).split("?")[0]
    const valid = post.title && /^https:\/\/(dev\.to|medium\.com|[\w-]+\.medium\.com)\//.test(url)
    if (valid && /^\d{4}-\d{2}-\d{2}/.test(post.date) && !byUrl.has(url)) {
      byUrl.set(url, { title: post.title, url, date: post.date.slice(0, 10) })
    }
  }
  return Array.from(byUrl.values())
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, count)
}

/** Either feed may fail without affecting the other. */
export async function fetchPosts(signal: AbortSignal): Promise<DatedPost[]> {
  const load = async (url: string) => {
    const res = await fetch(url, { signal })
    if (!res.ok) throw new Error(`${url} answered ${res.status}`)
    return res.json()
  }
  const [devto, medium] = await Promise.allSettled([load(FEEDS.devto), load(FEEDS.medium)])
  const posts: DatedPost[] = []
  if (devto.status === "fulfilled" && Array.isArray(devto.value)) {
    for (const p of devto.value) posts.push({ title: p.title, url: p.url, date: String(p.published_at) })
  }
  if (medium.status === "fulfilled" && Array.isArray(medium.value?.items)) {
    for (const p of medium.value.items) posts.push({ title: p.title, url: p.link, date: String(p.pubDate) })
  }
  return posts
}
