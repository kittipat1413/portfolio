import type { Metadata } from "next"
import Link from "next/link"
import { Code, ProjectPage, Section } from "@/components/project-page"
import { SeatDemo } from "@/components/seat-demo"
import { links } from "@/lib/site"

const intro = "A concert booking API in Go. When two people tap the same seat, only one of them gets it."

export const metadata: Metadata = {
  title: "Ticket Reservation",
  description: intro,
  alternates: { canonical: "/projects/ticket-reservation" },
}

const rules = [
  { title: "Redis answers first", text: "The first request locks the seat for five minutes. Anyone after that gets a quick no." },
  { title: "The database decides", text: "If Redis is down, the second request waits for the database row, then sees the seat is taken." },
  { title: "Nobody blocks a seat forever", text: "No payment within five minutes, and the seat goes back on sale by itself." },
]

/** Outside to inside. The go-common packages are the ones each folder really imports. */
const layers = [
  { name: "Delivery", folder: "internal/api", text: "Receives HTTP requests and sends answers.", uses: ["middleware", "errors"] },
  { name: "Use case", folder: "internal/usecase", text: "The steps to reserve a seat, with no HTTP or SQL inside.", uses: ["trace", "logger", "retry", "validator", "errors"] },
  { name: "Domain", folder: "internal/domain", text: "What a seat, a concert and a reservation are.", uses: ["errors"] },
  { name: "Infrastructure", folder: "internal/infra", text: "PostgreSQL and Redis. Can be swapped without touching the rules.", uses: ["lockmanager", "logger", "errors"] },
]

export default function TicketReservationPage() {
  return (
    <ProjectPage
      slug="ticket-reservation"
      intro={intro}
      links={[
        { label: "Source code", href: links.ticket },
        { label: "System design", href: links.ticketDesign },
      ]}
    >
      <section aria-label="Demo" id="demo" className="mx-auto max-w-[82rem] sm:px-5">
        <div className="bg-gradient-to-b from-[#ffe9d6] to-[#ffc9a3] px-4 py-10 dark:from-[#4a2a14] dark:to-[#24140a] sm:rounded-[2.25rem] sm:px-10 sm:py-14">
          <SeatDemo />
        </div>
        <p className="page mt-5 text-center text-[0.9375rem] text-muted-foreground">
          This runs in your browser and follows the steps of the{" "}
          <a href={links.ticketReserve} target="_blank" rel="noopener noreferrer" className="text-link">
            real Go code
          </a>
          , slowed down so you can watch.
        </p>
      </section>

      <Section title="Why nobody gets a double booking.">
        <ul className="grid gap-5 md:grid-cols-3">
          {rules.map((r) => (
            <li key={r.title} className="tile p-7 sm:p-8">
              <h3 className="text-2xl">{r.title}</h3>
              <p className="mt-3 text-muted-foreground">{r.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-5">
          <Code label="The two locks">{`SET seat_lock:concert:{cid}:zone:{zid}:seat:{sid} {session} NX PX 300000

SELECT * FROM seats WHERE id = ? FOR UPDATE;`}</Code>
        </div>
      </Section>

      <Section
        title="Clean architecture, in one picture."
        text={
          <>
            Each layer has one job. The highlighted packages come from{" "}
            <Link href="/projects/go-common" className="text-link">
              go-common
            </Link>
            , so this project is also a working example of how to use it.
          </>
        }
      >
        <ol className="grid gap-3">
          {layers.map((l) => (
            <li key={l.name} className="tile grid gap-x-8 gap-y-3 px-7 py-7 lg:grid-cols-[13rem_1fr_minmax(0,22rem)] lg:items-center">
              <div>
                <h3 className="text-2xl">{l.name}</h3>
                <p className="mt-1.5 font-mono text-sm text-muted-foreground">{l.folder}</p>
              </div>
              <p>{l.text}</p>
              <ul className="flex flex-wrap gap-2 lg:justify-end" aria-label="go-common packages used here">
                {l.uses.map((u) => (
                  <li key={u} className="rounded-full bg-primary px-3 py-1 text-sm font-medium text-primary-foreground">
                    {u}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>
    </ProjectPage>
  )
}
