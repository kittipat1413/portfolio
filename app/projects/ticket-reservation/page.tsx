import Link from "next/link"
import { Code, ProjectPage, Section } from "@/components/project-page"
import { SeatDemo } from "@/components/seat-demo"
import { pageMetadata } from "@/lib/metadata"
import { links } from "@/lib/site"

const intro = "An example Go service that shows how go-common fits into clean architecture. It is here to learn from, not a live product."

export const metadata = pageMetadata("/projects/ticket-reservation", "Ticket Reservation", intro)

const rules = [
  { title: "Redis answers first", text: "The first request locks the seat for five minutes. Anyone after that gets a quick no." },
  { title: "The database decides", text: "If Redis is down, the second request waits for the database row, then sees the seat is taken." },
  { title: "A hold runs out", text: "A seat is held for five minutes. After that, someone else can take it." },
]

/** The go-common packages are the ones each folder really imports. Start-up includes internal/config. */
const layers = [
  { name: "Delivery", folder: "internal/api", text: "Receives HTTP requests and sends answers.", uses: ["logger", "errors"] },
  { name: "Use case", folder: "internal/usecase", text: "The steps to reserve a seat, with no HTTP or SQL inside.", uses: ["trace", "logger", "retry", "validator", "errors"] },
  { name: "Domain", folder: "internal/domain", text: "What a seat, a concert and a reservation are.", uses: ["errors"] },
  { name: "Infrastructure", folder: "internal/infra", text: "PostgreSQL and Redis. Can be swapped without touching the rules.", uses: ["lockmanager", "logger", "errors"] },
  { name: "Start-up", folder: "internal/server", text: "Loads the settings, connects the layers and runs the server.", uses: ["config", "middleware", "serverutils", "trace", "retry"] },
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
      <Section
        title="Clean architecture, layer by layer."
        text={
          <>
            Each layer has one job. The highlighted packages are the ones it uses from{" "}
            <Link href="/projects/go-common" className="text-link">
              go-common
            </Link>
            , 9 of the 12 in total.
          </>
        }
      >
        <ol className="grid gap-3">
          {layers.map((l) => (
            <li key={l.name} className="tile grid gap-x-8 gap-y-3 px-7 py-7 lg:grid-cols-[13rem_1fr_minmax(0,27rem)] lg:items-center">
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

      <Section
        title="Then follow one use case."
        text={
          <>
            Holding a seat goes through every layer. Two people tap the same seat,{" "}
            <span className="whitespace-nowrap">go-common’s</span> lock manager lets one of them through, and the database
            has the final say.
          </>
        }
      />

      <section aria-label="Demo" id="demo" className="mx-auto max-w-[82rem] pb-6 sm:px-5 sm:pb-10">
        <div className="bg-gradient-to-b from-[#ffe9d6] to-[#ffc9a3] px-4 py-10 dark:from-[#4a2a14] dark:to-[#24140a] sm:rounded-[2.25rem] sm:px-10 sm:py-14">
          <SeatDemo />
        </div>
        <p className="page mt-5 text-center text-[0.9375rem] text-muted-foreground">
          This runs in your browser and follows the steps of the{" "}
          <a href={links.ticketReserve} target="_blank" rel="noopener noreferrer" className="text-link">
            Go code
          </a>
          , slowed down so you can watch.
        </p>
      </section>

      <Section title="How it avoids a double booking.">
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
    </ProjectPage>
  )
}
