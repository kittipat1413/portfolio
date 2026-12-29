import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = { title: "Page not found" }

export default function NotFound() {
  return (
    <div className="page py-28 text-center sm:py-40">
      <h1 className="display">Page not found</h1>
      <p className="mx-auto mt-5 max-w-md text-xl leading-snug text-muted-foreground">
        The link may be old, or the address has a typo.
      </p>
      <p className="mt-8">
        <Link href="/" className="btn btn-primary">
          Go to the home page
        </Link>
      </p>
    </div>
  )
}
