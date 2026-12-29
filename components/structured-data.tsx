import { education, links, site } from "@/lib/site"

const id = { person: `${site.url}/#person`, website: `${site.url}/#website` }

const person = {
  "@type": "Person",
  "@id": id.person,
  name: site.name,
  url: site.url,
  image: `${site.url}/profile-portrait.jpg`,
  jobTitle: "Lead engineer",
  description: site.bio,
  address: { "@type": "PostalAddress", addressLocality: "Bangkok", addressCountry: "TH" },
  alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
  sameAs: [links.linkedin, links.github, links.medium, links.devto, links.credly],
}

const website = { "@type": "WebSite", "@id": id.website, name: site.name, url: site.url, publisher: { "@id": id.person } }

const profilePage = {
  "@type": "ProfilePage",
  "@id": `${site.url}/about`,
  url: `${site.url}/about`,
  isPartOf: { "@id": id.website },
  mainEntity: { "@id": id.person },
}

/** Tells search engines whose site this is and which profiles belong to the same person. Nothing is shown on the page. */
export function StructuredData({ page }: { page: "home" | "about" }) {
  const data = {
    "@context": "https://schema.org",
    "@graph": page === "about" ? [profilePage, website, person] : [website, person],
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}
