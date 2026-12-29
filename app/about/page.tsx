import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Certificates } from "@/components/certificates"
import { skills } from "@/lib/site"

export const metadata: Metadata = {
  title: "About",
  description: "Kittipat is a lead engineer in Bangkok who designs backend systems in Go for investments, payments and healthcare, and leads a squad.",
  alternates: { canonical: "/about" },
}

/** I started in July 2018. */
const years = Math.floor((Date.now() - Date.UTC(2018, 6)) / (365.25 * 24 * 60 * 60 * 1000))

const results = [
  { value: `${years}+`, text: "years of building and running software" },
  { value: "~70%", text: "fewer infrastructure story points after I introduced infrastructure as code" },
  { value: "~90%", text: "less time to find the cause of a production issue with a Claude skill I built" },
  { value: "35+", text: "articles on Go, cloud and security, shared in public" },
]

const strengths = [
  {
    title: "Built for bad days",
    text: "Services slow down, networks drop, users click twice. I plan for all of it before writing the first line.",
  },
  {
    title: "From code to production",
    text: "I don’t stop at the code. I build the cloud infrastructure too, with Kubernetes, Terraform and ArgoCD, so every release is repeatable.",
  },
  {
    title: "Problems found early",
    text: "Tracing, metrics and alerts that mean something, so the team knows about a problem before a customer has to report it.",
  },
  {
    title: "Engineers who grow",
    text: "I set direction with RFCs and code reviews, give people work that stretches them, and stay close while they own it.",
  },
]

export default function AboutPage() {
  return (
    <div className="page pb-28 pt-16 sm:pb-40 sm:pt-24">
      <div className="grid gap-12 lg:grid-cols-[1fr_26rem] lg:items-center lg:gap-20">
        <div>
          <h1 className="display">About me</h1>
          <div className="mt-8 max-w-2xl space-y-5 text-xl leading-relaxed">
            <p>
              I’m Kittipat, a lead engineer in Bangkok. I design backend systems in Go for products where mistakes are
              expensive: investments, payments and healthcare.
            </p>
            <p>
              Today I lead a squad. I set the technical direction, still write code, and push the people around me to take
              on more than they did last year. Building good things with a team that keeps getting better is the part I
              love most.
            </p>
          </div>
          <p className="mt-8 flex flex-wrap gap-3">
            <Link href="/experience" className="btn btn-primary">
              See my experience
            </Link>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-soft">
              Resume
            </a>
          </p>
        </div>
        <Image
          src="/profile-portrait.jpg"
          alt="Kittipat by a lake, with Mount Fuji behind"
          width={640}
          height={800}
          priority
          className="w-full rounded-[1.75rem]"
        />
      </div>

      <dl className="mt-20 grid grid-cols-2 gap-4 sm:mt-28 sm:gap-5 lg:grid-cols-4">
        {results.map((r) => (
          <div key={r.text} className="tile flex flex-col-reverse justify-end p-5 sm:p-7">
            <dt className="mt-2 text-[0.9375rem] leading-snug text-muted-foreground sm:text-base sm:leading-snug">{r.text}</dt>
            <dd className="text-4xl font-semibold tracking-tight sm:text-6xl">{r.value}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-28 sm:mt-40">
        <h2 className="headline mb-10 sm:mb-14">What I’m good at.</h2>
        <ul className="grid gap-5 md:grid-cols-2">
          {strengths.map((e) => (
            <li key={e.title} className="tile p-7 sm:p-10">
              <h3 className="text-2xl sm:text-3xl">{e.title}</h3>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{e.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-28 sm:mt-40">
        <h2 className="headline mb-10">What I work with.</h2>
        <dl>
          {skills.map((s) => (
            <div key={s.title} className="grid gap-1 border-t py-6 sm:grid-cols-[16rem_1fr] sm:gap-8">
              <dt className="text-xl font-semibold tracking-tight">{s.title}</dt>
              <dd className="text-lg text-muted-foreground">{s.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="certifications" className="mt-28 sm:mt-40">
        <h2 className="headline mb-10 sm:mb-14">Professional certifications.</h2>
        <Certificates />
      </section>
    </div>
  )
}
