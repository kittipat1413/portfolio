import { ArrowUpRight } from "lucide-react"
import { PostArt } from "@/components/visuals/post-art"
import { featuredPosts } from "@/lib/site"
import { cn } from "@/lib/utils"

export function FeaturedPosts({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  return (
    <div className="grid gap-12 sm:gap-14">
      {featuredPosts.map(({ topic, posts }) => (
        <div key={topic}>
          <Heading className="mb-5 text-2xl">{topic}</Heading>
          <ul className={cn("grid gap-4 sm:gap-5", posts.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3")}>
            {posts.map((post) => (
              <li key={post.url}>
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "tile group flex h-full items-center gap-5 p-5 transition-colors hover:bg-muted sm:p-7",
                    posts.length === 3 && "md:flex-col-reverse md:items-stretch md:justify-end md:gap-6"
                  )}
                >
                  <span className="flex min-w-0 flex-1 flex-col self-stretch">
                    <span className="text-lg font-semibold leading-snug tracking-tight sm:text-[1.375rem] sm:leading-[1.25]">
                      {post.title}
                    </span>
                    <span className="mt-auto flex items-center gap-1 pt-3 text-[0.9375rem] text-muted-foreground group-hover:text-primary">
                      Read on {post.url.includes("dev.to") ? "DEV.to" : "Medium"}
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </span>
                  </span>
                  <PostArt
                    name={post.art}
                    className={cn("h-20 w-24 shrink-0 sm:h-32 sm:w-44", posts.length === 3 && "md:h-32 md:w-full")}
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
