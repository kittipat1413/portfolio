import type { Metadata } from "next"
import { ArrowUpRight } from "lucide-react"
import { SiDevdotto, SiMedium } from "react-icons/si"
import { FeaturedPosts } from "@/components/featured-posts"
import { RecentPosts } from "@/components/recent-posts"
import { links, postTopics } from "@/lib/site"

export const metadata: Metadata = {
  title: "Writing",
  description: "Articles by Kittipat about Go, cloud and security, in English and Thai.",
  alternates: { canonical: "/writing" },
}

export default function WritingPage() {
  return (
    <div className="pb-28 pt-16 sm:pb-40 sm:pt-24">
      <div className="page">
        <h1 className="display">Writing</h1>
        <p className="mb-10 mt-5 max-w-2xl text-xl leading-snug text-muted-foreground sm:mb-14 sm:text-2xl sm:leading-snug">
          Go, cloud and security, explained the way I wish someone had explained them to me.
        </p>
      </div>
      <div className="page">
        <FeaturedPosts heading="h2" />
      </div>

      <section className="page mt-24 sm:mt-32">
        <h2 className="headline mb-10">Latest</h2>
        <RecentPosts />
        <p className="mt-8 flex flex-wrap gap-3">
          <a href={links.devto} target="_blank" rel="noopener noreferrer" className="btn btn-soft">
            <SiDevdotto className="h-5 w-5" aria-hidden />
            Follow on DEV.to
          </a>
          <a href={links.medium} target="_blank" rel="noopener noreferrer" className="btn btn-soft">
            <SiMedium className="h-5 w-5" aria-hidden />
            Follow on Medium
          </a>
        </p>
      </section>

      <section className="page mt-24 sm:mt-32">
        <h2 className="headline mb-10">More by topic</h2>
        <div className="grid gap-12 md:grid-cols-3">
          {postTopics.map((t) => (
            <div key={t.topic}>
              <h3 className="mb-3 text-2xl">{t.topic}</h3>
              <ul>
                {t.posts.map((p) => (
                  <li key={p.url} className="border-t">
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 py-4 text-lg font-medium leading-snug hover:text-primary"
                    >
                      {p.title}
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
