import { contactLinks, contactNote } from "@/content/profile";
import { Section } from "./Section";

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="max-w-[36rem] font-serif text-[clamp(1.4rem,2.6vw,1.8rem)] leading-[1.35] tracking-[-0.01em] text-balance text-ink">
        {contactNote}
      </p>

      <dl className="mt-10 max-w-[36rem] divide-y divide-line border-y border-line font-sans text-[0.9375rem]">
        {contactLinks.map((link) => (
          <div key={link.label} className="grid grid-cols-[8rem_minmax(0,1fr)] gap-x-4 py-3">
            <dt className="text-muted">{link.label}</dt>
            <dd className="min-w-0 break-words">
              {link.href ? (
                <a href={link.href} className="link text-ink">
                  {link.display ?? link.href.replace(/^mailto:|^https?:\/\/(www\.)?/, "")}
                </a>
              ) : (
                <span className="placeholder-link" title={`${link.label}: not yet added`}>
                  To be added
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
