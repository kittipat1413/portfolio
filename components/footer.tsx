import { SiCredly, SiDevdotto, SiGithub, SiLinkedin, SiMedium } from "react-icons/si"
import { links, site } from "@/lib/site"

const profiles = [
  { name: "GitHub", href: links.github, Icon: SiGithub },
  { name: "LinkedIn", href: links.linkedin, Icon: SiLinkedin },
  { name: "Medium", href: links.medium, Icon: SiMedium },
  { name: "DEV.to", href: links.devto, Icon: SiDevdotto },
  { name: "Credly", href: links.credly, Icon: SiCredly },
]

export function Footer() {
  return (
    <footer id="contact" className="bg-card">
      <div className="page py-20 text-center sm:py-28">
        <h2 className="headline">Let’s talk.</h2>
        <p className="mx-auto mt-4 max-w-md text-xl leading-snug text-muted-foreground">
          About a role, a project, or something you are stuck on.
        </p>
        <p className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${site.email}`} className="btn btn-primary">
            Email me
          </a>
          <a href={site.phone.href} className="btn btn-soft">
            {site.phone.label}
          </a>
        </p>
      </div>
      <div className="page border-t py-10 text-center">
        <h3 className="text-[0.9375rem] tracking-normal">Find me on</h3>
        <ul className="mt-4 flex flex-wrap justify-center gap-x-2 gap-y-1">
          {profiles.map(({ name, href, Icon }) => (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[2.75rem] items-center gap-2.5 rounded-full px-4 text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground"
              >
                <Icon className="h-5 w-5" aria-hidden />
                {name}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-muted-foreground">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  )
}
