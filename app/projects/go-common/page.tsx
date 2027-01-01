import Link from "next/link"
import { LogViewer } from "@/components/log-viewer"
import { Code, ProjectPage, Section } from "@/components/project-page"
import { TraceViewer } from "@/components/trace-viewer"
import { pageMetadata } from "@/lib/metadata"
import { links } from "@/lib/site"

const intro = "The parts every Go backend needs, ready to use. So a new service can start with its actual feature."

export const metadata = pageMetadata("/projects/go-common", "go-common", intro)

const packages = [
  ["trace", "Follow one request through every service"],
  ["logger", "JSON logs that carry the trace ID"],
  ["errors", "One error format, with the right HTTP status"],
  ["retry", "Try again, with a pause that grows"],
  ["lockmanager", "One lock interface, in memory or Redis"],
  ["middleware", "Logging, recovery and request IDs for Gin"],
  ["validator", "Check requests before they go further"],
  ["config", "Typed settings from files and environment"],
  ["cache", "In-memory cache with expiry"],
  ["event", "Read and handle incoming messages"],
  ["serverutils", "Shut down without dropping requests"],
  ["sftp", "File transfer with a connection pool"],
]

const code = [
  { digits: "4", label: "Client error" },
  { digits: "02", label: "Not found" },
  { digits: "001", label: "Defined by the service" },
]

/** The first is from the go-common guide, the others are used in Ticket Reservation. */
const examples = [
  { code: "402001", text: "User not found", http: 404 },
  { code: "403001", text: "Seat is already booked", http: 409 },
  { code: "403002", text: "Seat is held by someone else", http: 409 },
  { code: "503001", text: "Service is paused after too many failures", http: 503 },
]

export default function GoCommonPage() {
  return (
    <ProjectPage
      slug="go-common"
      intro={intro}
      links={[
        { label: "Read the docs", href: links.goCommonDocs },
        { label: "API reference", href: links.goCommonReference },
        { label: "Source code", href: links.goCommon },
      ]}
    >
      <Section
        title="See where the time goes."
        text="With OpenTelemetry tracing, you can open one slow request and see which step was slow. The data works with the tool you already have."
      >
        <TraceViewer />
        <div className="mt-5">
          <Code label="Tracing a function with go-common">{`tp, err := trace.InitTracerProvider(ctx, "my-service", &endpoint, trace.ExporterGRPC)
defer tp.Shutdown(ctx)

result, err := trace.TraceFunc(ctx, tracer, func(ctx context.Context) (string, error) {
	return doWork(ctx) // shows up as its own step
})`}</Code>
        </div>
      </Section>

      <Section
        title="Logs that tell the whole story."
        text="You write the message. go-common adds when, where and which request it belongs to, always in the same format."
      >
        <LogViewer />
        <p className="mt-5 max-w-3xl text-muted-foreground">
          The trace_id is the same one you see in Datadog, Uptrace or Jaeger, so you can go from a log line straight to its
          trace.
        </p>
      </Section>

      <Section
        title="Six digits that explain an error."
        text="Every part of the code means something, so logs, alerts and apps can all react to the same number."
      >
        <dl className="grid grid-cols-3 gap-3 sm:gap-5">
          {code.map((c) => (
            <div key={c.digits} className="tile flex flex-col-reverse justify-end px-4 py-6 sm:px-9 sm:py-9">
              <dt className="mt-2 text-sm leading-snug text-muted-foreground sm:text-lg">{c.label}</dt>
              <dd className="text-4xl font-semibold tabular-nums tracking-tight sm:text-7xl">{c.digits}</dd>
            </div>
          ))}
        </dl>
        <div className="tile mt-3 px-5 py-3 sm:mt-5 sm:px-9 sm:py-5">
          <table className="w-full text-left">
            <thead className="text-sm text-muted-foreground">
              <tr>
                <th scope="col" className="py-3 pr-4 font-medium">
                  Code
                </th>
                <th scope="col" className="py-3 pr-4 font-medium">
                  What happened
                </th>
                <th scope="col" className="py-3 text-right font-medium">
                  HTTP status
                </th>
              </tr>
            </thead>
            <tbody>
              {examples.map((e) => (
                <tr key={e.code} className="border-t">
                  <td className="py-4 pr-4 font-semibold tabular-nums sm:text-xl">{e.code}</td>
                  <td className="py-4 pr-4 leading-snug sm:text-lg">{e.text}</td>
                  <td className="py-4 text-right tabular-nums sm:text-lg">{e.http}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-5 max-w-3xl text-muted-foreground">
          go-common picks the HTTP status from the first three digits, and refuses a code that does not follow the format. Put a
          service name in front, like USER-SVC-402001, and you also know where the error came from.
        </p>
      </Section>

      <Section title="What’s inside.">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map(([name, text]) => (
            <li key={name}>
              <a
                href={`${links.goCommon}/tree/main/framework/${name}`}
                target="_blank"
                rel="noopener noreferrer"
                className="tile block h-full p-6 transition-colors hover:bg-muted"
              >
                <h3 className="text-xl">{name}</h3>
                <p className="mt-2 leading-snug text-muted-foreground">{text}</p>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title="See it all working together."
        text={
          <>
            <Link href="/projects/ticket-reservation" className="text-link">
              Ticket Reservation
            </Link>{" "}
            is an example service I wrote to show how go-common fits into clean architecture. It uses 9 of the 12 packages.
            The library itself is at version 0.22.0, with 90.8% test coverage and an MIT licence.
          </>
        }
      />
    </ProjectPage>
  )
}
