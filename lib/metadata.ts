import type { Metadata } from "next"
import { site } from "@/lib/site"

/** What apps show when a page is shared. A page replaces this whole block, so it starts from here. */
export const openGraph = {
  type: "website",
  siteName: site.name,
  title: site.title,
  description: site.description,
  images: [{ url: "/og.jpg", width: 1200, height: 630, alt: site.title }],
} satisfies Metadata["openGraph"]

export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...openGraph, title, description, url: path },
  }
}
