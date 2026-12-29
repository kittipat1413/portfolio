import type { MetadataRoute } from "next"
import { projects, site } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/projects", "/experience", "/writing", "/about", ...projects.map((p) => `/projects/${p.slug}`)]
  return pages.map((path) => ({ url: site.url + path }))
}
