import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { certificates, links } from "@/lib/site"

const [first, ...others] = certificates

export function Certificates() {
  return (
    <div>
      <div className="grid gap-5 lg:grid-cols-2">
        <a
          href={first.link}
          target="_blank"
          rel="noopener noreferrer"
          className="tile rise group flex flex-col items-center justify-center gap-7 px-6 py-14 text-center"
        >
          <Image
            src={first.image}
            alt=""
            width={1040}
            height={1040}
            className="w-56 transition-transform duration-700 ease-out group-hover:scale-105 sm:w-72"
          />
          <CertificateText {...first} large />
        </a>
        <ul className="grid grid-cols-2 gap-5">
          {others.map((c) => (
            <li key={c.title} className="tile rise">
              <a
                href={c.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col items-center justify-center gap-4 px-3 py-8 text-center"
              >
                <Image
                  src={c.image}
                  alt=""
                  width={340}
                  height={340}
                  className="w-24 transition-transform duration-500 ease-out group-hover:scale-105 sm:w-32"
                />
                <CertificateText {...c} />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-8 text-center">
        <a href={links.credly} target="_blank" rel="noopener noreferrer" className="text-link">
          Check them on Credly
        </a>
      </p>
    </div>
  )
}

function CertificateText({ title, issuer, date, large }: { title: string; issuer: string; date: string; large?: boolean }) {
  return (
    <div>
      <h3 className={large ? "text-2xl sm:text-3xl" : "text-base tracking-tight sm:text-lg"}>
        {title}
        <ArrowUpRight className="ml-1 inline h-[0.8em] w-[0.8em] text-muted-foreground" aria-hidden />
      </h3>
      <p className={large ? "mt-2 text-lg text-muted-foreground" : "mt-1.5 text-sm leading-snug text-muted-foreground"}>
        {issuer}, {date}
      </p>
    </div>
  )
}
