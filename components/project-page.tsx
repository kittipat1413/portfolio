import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { projects, type ProjectSlug } from "@/lib/site"
import { cn } from "@/lib/utils"

export function ProjectPage({
  slug,
  intro,
  links,
  children,
}: {
  slug: ProjectSlug
  intro: string
  links: { label: string; href: string }[]
  children: React.ReactNode
}) {
  const project = projects.find((p) => p.slug === slug)!
  return (
    <article>
      <header className="page pb-14 pt-8 text-center sm:pb-20 sm:pt-12">
        <p className="mb-6 sm:mb-8">
          <Link href="/projects" className="text-link inline-flex items-center gap-1.5 py-2">
            <ArrowLeft className="h-4 w-4" aria-hidden />
            All projects
          </Link>
        </p>
        <h1 className="display">{project.title}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-xl leading-snug text-muted-foreground sm:text-2xl sm:leading-snug">
          {intro}
        </p>
        <p className="mt-8 flex flex-wrap justify-center gap-3">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn("btn", i === 0 ? "btn-primary" : "btn-soft")}
            >
              {l.label}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          ))}
        </p>
        <p className="mt-6 text-muted-foreground">{project.tech}</p>
      </header>
      {children}
      <p className="page pb-24 pt-8 text-center sm:pb-32">
        <Link href="/projects" className="btn btn-primary">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to all projects
        </Link>
      </p>
    </article>
  )
}

export function Section({
  id,
  title,
  text,
  children,
}: {
  id?: string
  title: string
  text?: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <section id={id} className="page py-14 sm:py-20">
      <h2 className="headline max-w-3xl">{title}</h2>
      {text && (
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl sm:leading-relaxed">{text}</p>
      )}
      {children && <div className="mt-10 sm:mt-12">{children}</div>}
    </section>
  )
}

export function Code({ children, label }: { children: string; label: string }) {
  return (
    <pre
      tabIndex={0}
      aria-label={label}
      className="overflow-x-auto rounded-[1.75rem] bg-[#1b1c20] p-6 font-mono text-[0.875rem] leading-7 text-[#f1f1f4] sm:p-9 sm:text-[0.9375rem]"
    >
      <code>{children}</code>
    </pre>
  )
}

/** Hardware in the order data travels through it. `link` names the connection to the next part. */
export function Chain({
  parts,
}: {
  parts: { name: string; text: string; art: React.ReactNode; link?: string }[]
}) {
  return (
    <ol className="tile flex flex-col px-6 py-10 lg:flex-row lg:px-10 lg:py-16">
      {parts.map((p) => (
        <li key={p.name} className={cn("flex flex-col lg:flex-row", p.link && "lg:flex-[1.8]", !p.link && "lg:flex-1")}>
          <div className="grid grid-cols-[6.5rem_1fr] items-center gap-x-5 lg:flex lg:flex-1 lg:flex-col lg:items-center lg:text-center">
            <div className="flex h-24 items-center justify-center drop-shadow-xl lg:h-36 [&>svg]:max-h-full [&>svg]:w-full">
              {p.art}
            </div>
            <div className="lg:mt-6">
              <h3 className="text-lg tracking-tight">{p.name}</h3>
              <p className="mt-1.5 text-[0.9375rem] leading-snug text-muted-foreground">{p.text}</p>
            </div>
          </div>
          {p.link && (
            <div className="ml-[3.1rem] flex h-20 items-center gap-6 lg:ml-0 lg:h-36 lg:w-24 lg:shrink-0 lg:flex-col lg:justify-center lg:gap-3 xl:w-28">
              <span className="order-2 text-sm font-medium lg:order-1 lg:flex lg:h-10 lg:max-w-[5.5rem] lg:items-end lg:text-center lg:leading-tight">
                {p.link}
              </span>
              <span aria-hidden className="wire order-1 h-full w-1.5 lg:order-2 lg:h-1.5 lg:w-full" />
              <span className="order-3 hidden lg:block lg:h-10" />
            </div>
          )}
        </li>
      ))}
    </ol>
  )
}
