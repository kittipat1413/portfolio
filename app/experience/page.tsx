import type { Metadata } from "next"
import { Timeline } from "@/components/timeline"
import { education, jobs } from "@/lib/site"

export const metadata: Metadata = {
  title: "Experience",
  description: "Work experience and education of Kittipat Poonyakariyakorn, lead engineer in Bangkok.",
  alternates: { canonical: "/experience" },
}

export default function ExperiencePage() {
  return (
    <div className="page pb-28 pt-16 sm:pb-40 sm:pt-24">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6 sm:mb-14">
        <h1 className="display">Experience</h1>
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-primary mb-2">
          Open resume
        </a>
      </div>
      <Timeline />

      <div className="mt-24 grid gap-20 sm:mt-32 sm:gap-28">
        {jobs.map((job) => (
          <article key={job.id} id={job.id} className="grid gap-7 lg:grid-cols-[20rem_1fr] lg:gap-16">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <h2 className="text-3xl sm:text-4xl">{job.company}</h2>
              <p className="mt-3 text-lg">{job.role}</p>
              <p className="text-muted-foreground">{job.period}</p>
            </div>
            <div>
              <p className="text-2xl font-semibold leading-snug tracking-tight sm:text-3xl sm:leading-snug">{job.summary}</p>
              {job.results && (
                <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                  {job.results.map((r) => (
                    <div key={r.value} className="tile flex flex-col-reverse justify-end p-7">
                      <dt className="mt-2 leading-snug text-muted-foreground">{r.text}</dt>
                      <dd className="text-5xl font-semibold tracking-tight sm:text-6xl">{r.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <ul className="mt-7 max-w-2xl list-disc space-y-3 pl-5 text-lg leading-relaxed marker:text-input">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <ul className="mt-7 flex flex-wrap gap-2" aria-label="Worked with">
                {job.tech.map((t) => (
                  <li key={t} className="rounded-full bg-card px-3.5 py-1.5 text-[0.9375rem]">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <section id="education" className="mt-28 sm:mt-40">
        <h2 className="headline mb-10">Education</h2>
        <ul className="grid gap-5 md:grid-cols-2">
          {education.map((e) => (
            <li key={e.school} className="tile p-7 sm:p-10">
              <h3 className="text-2xl sm:text-3xl">{e.school}</h3>
              <p className="mt-3 text-lg">{e.degree}</p>
              <p className="text-muted-foreground">{e.period}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
