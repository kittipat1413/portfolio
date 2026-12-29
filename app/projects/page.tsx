import type { Metadata } from "next"
import { ProjectTiles } from "@/components/project-tiles"

export const metadata: Metadata = {
  title: "Projects",
  description: "Backend systems in Go and hardware projects by Kittipat, with demos you can play.",
  alternates: { canonical: "/projects" },
}

export default function ProjectsPage() {
  return (
    <div className="page pb-28 pt-16 sm:pb-40 sm:pt-24">
      <h1 className="display">Projects</h1>
      <p className="mb-12 mt-5 max-w-2xl text-xl leading-snug text-muted-foreground sm:mb-16 sm:text-2xl sm:leading-snug">
        A few examples I can share in public. Open any of them, most have something to try.
      </p>
      <ProjectTiles heading="h2" />
    </div>
  )
}
