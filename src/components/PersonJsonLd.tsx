import { contactLinks, profile } from "@/content/profile";

/** schema.org Person data so search engines can identify the page's subject. */
export function PersonJsonLd() {
  const sameAs = contactLinks
    .map((link) => link.href)
    .filter((href): href is string => !!href && /^https?:/.test(href));
  const email = contactLinks.find((link) => link.href?.startsWith("mailto:"))?.href;

  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    givenName: profile.givenName,
    familyName: profile.familyName,
    description: profile.description,
    affiliation: { "@type": "CollegeOrUniversity", name: "ETH Zürich" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Sabancı University" },
    ...(profile.siteUrl && {
      url: profile.siteUrl,
      image: new URL(profile.portrait.src.src, profile.siteUrl).toString(),
    }),
    ...(email && { email }),
    ...(sameAs.length > 0 && { sameAs }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
