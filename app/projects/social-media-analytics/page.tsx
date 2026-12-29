import type { Metadata } from "next"
import { EngagementExplorer } from "@/components/engagement-explorer"
import { ProjectPage, Section } from "@/components/project-page"
import { repo } from "@/lib/site"

const intro = "A dashboard that compares four platforms, so you can see when people engage and what they engage with."

export const metadata: Metadata = {
  title: "Social Media Analytics",
  description: intro,
  alternates: { canonical: "/projects/social-media-analytics" },
}

/** Averages per post from datasets/df_ig_img_video.csv. */
const formats = [
  { name: "Video", average: 57_028 },
  { name: "Image", average: 35_925 },
]

export default function AnalyticsPage() {
  return (
    <ProjectPage slug="social-media-analytics" intro={intro} links={[{ label: "Source code", href: repo("Social-media-analytics") }]}>
      <Section title="When should you post?" text="Total engagement by day and hour, from the project’s own data. Darker means more. Pick a platform.">
        <EngagementExplorer />
      </Section>
      <Section title="Video wins on Instagram." text="Average engagement per post. An average video got 59% more than an average image.">
        <dl className="tile grid gap-8 p-6 sm:p-10">
          {formats.map((f, i) => (
            <div key={f.name}>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-xl font-semibold">{f.name}</dt>
                <dd className="text-xl tabular-nums sm:text-2xl">{f.average.toLocaleString("en-US")}</dd>
              </div>
              <div className="mt-3 h-10 overflow-hidden rounded-xl bg-foreground/10" aria-hidden>
                <div className={`h-full rounded-xl ${i === 0 ? "bg-primary" : "bg-primary/50"}`} style={{ width: `${(f.average / formats[0].average) * 100}%` }} />
              </div>
            </div>
          ))}
        </dl>
      </Section>
      <Section title="How it was made." text="Python and Pandas prepare the data, Plotly draws the charts, and Dash turns them into a web page." />
    </ProjectPage>
  )
}
