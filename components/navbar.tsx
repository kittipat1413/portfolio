"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import { Menu, Moon, Sun, X } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Experience", path: "/experience" },
  { name: "Projects", path: "/projects" },
  { name: "Writing", path: "/writing" },
]

const iconButton =
  "inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-foreground/10"

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()
  const pathname = usePathname()

  // The open menu covers the page, so the page behind it should not scroll.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    const widen = () => window.innerWidth >= 768 && setOpen(false)
    window.addEventListener("keydown", close)
    window.addEventListener("resize", widen)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", close)
      window.removeEventListener("resize", widen)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 h-14">
      <div className={cn("h-full backdrop-blur-xl", open ? "bg-background" : "bg-background/80")}>
        <div className="page flex h-full items-center justify-between gap-6">
          <Link href="/" className="py-2 text-lg font-semibold tracking-tight" onClick={() => setOpen(false)}>
            Kittipat P.
          </Link>
          <div className="flex items-center gap-1">
            <nav aria-label="Main" className="hidden items-center md:flex">
              {navItems.map((item) => {
                const active = item.path === "/" ? pathname === "/" : pathname.startsWith(item.path)
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-full px-4 py-2 text-[0.9375rem] transition-colors hover:text-foreground",
                      active ? "font-medium text-foreground" : "text-foreground/75"
                    )}
                  >
                    {item.name}
                  </Link>
                )
              })}
            </nav>
            <button
              type="button"
              aria-label="Switch between light and dark"
              className={iconButton}
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            >
              <Sun className="hidden h-[1.15rem] w-[1.15rem] dark:block" aria-hidden />
              <Moon className="h-[1.15rem] w-[1.15rem] dark:hidden" aria-hidden />
            </button>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className={cn(iconButton, "-mr-2 md:hidden")}
              onClick={() => setOpen(!open)}
            >
              {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
            </button>
          </div>
        </div>
      </div>
      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-14 bg-background md:hidden"
      >
        <div className="page grid gap-1 pt-6">
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className="py-3 text-3xl font-semibold tracking-tight"
              onClick={() => setOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="py-3 text-3xl font-semibold tracking-tight">
            Resume
          </a>
        </div>
      </nav>
    </header>
  )
}
