import { profile } from "@/content/profile";
import { publications } from "@/content/publications";
import { MaybeLinkText } from "./MaybeLinkText";
import { Section } from "./Section";

export function Publications() {
  return (
    <Section id="publications" title="Publications">
      <ol className="space-y-10">
        {publications.map((pub) => (
          <li
            key={pub.id}
            id={`pub-${pub.id}`}
            className="grid grid-cols-[minmax(0,1fr)] gap-y-1.5 sm:grid-cols-[4rem_minmax(0,1fr)] sm:gap-x-6"
          >
            <p className="font-sans text-[0.8125rem] text-muted tabular-nums sm:pt-[0.3rem]">
              {pub.year}
            </p>
            <div>
              <p className="font-serif text-[1.2rem] leading-[1.4] text-balance text-ink">
                {pub.title}
              </p>
              <p className="mt-2 text-[1rem] leading-relaxed text-ink-soft">
                {pub.authors.map((author, i) => (
                  <span key={author}>
                    {i > 0 && ", "}
                    {author === profile.authorName ? (
                      <span className="font-semibold text-ink">{author}</span>
                    ) : (
                      author
                    )}
                  </span>
                ))}
              </p>
              <p className="mt-1 text-[1rem] text-muted italic">
                {pub.venue}, {pub.year}
              </p>
              {pub.links.length > 0 && (
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-sans text-[0.84rem]">
                  {pub.links.map((link) => (
                    <li key={link.label}>
                      <MaybeLinkText link={link} className="text-ink">
                        {link.label}
                        <span aria-hidden="true"> ↗</span>
                      </MaybeLinkText>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
