import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Certificates } from "@/components/certificates"
import { FeaturedPosts } from "@/components/featured-posts"
import { Hero } from "@/components/hero"
import { ProjectTiles } from "@/components/project-tiles"
import { StructuredData } from "@/components/structured-data"
import { Timeline } from "@/components/timeline"

export const metadata: Metadata = { alternates: { canonical: "/" } }

export default function Home() {
  return (
    <>
      <StructuredData page="home" />
      <Hero />

      <section aria-labelledby="experience" className="page py-24 sm:py-32">
        <SectionHead id="experience" title="Experience." href="/experience" more="See full experience" />
        <Timeline base="/experience" />
      </section>

      <section aria-labelledby="projects" className="page pb-28 sm:pb-40">
        <SectionHead id="projects" title="Selected projects." />
        <ProjectTiles />
      </section>

      <section aria-labelledby="certificates" className="page pb-28 sm:pb-40">
        <SectionHead id="certificates" title="Professional certifications." />
        <Certificates />
      </section>

      <section aria-labelledby="writing" className="page pb-28 sm:pb-40">
        <SectionHead id="writing" title="I write about what I learn." href="/writing" more="All my writing" />
        <FeaturedPosts />
      </section>
    </>
  )
}

function SectionHead({ id, title, href, more }: { id: string; title: string; href?: string; more?: string }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-5 sm:mb-14">
      <h2 id={id} className="headline">
        {title}
      </h2>
      {href && (
        <Link href={href} className="btn btn-soft">
          {more}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      )}
    </div>
  )
}
