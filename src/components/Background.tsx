import { education, experience, experienceIntro } from "@/content/background";
import { Section } from "./Section";

export function Education() {
  return (
    <Section id="education" title="Education">
      <ol className="space-y-10">
        {education.map((entry) => (
          <li
            key={entry.institution}
            className="grid grid-cols-[minmax(0,1fr)] gap-y-1 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-x-10"
          >
            <div>
              <h3 className="font-serif text-[1.3rem] leading-snug text-ink">
                {entry.institution}
              </h3>
              <p className="mt-0.5 text-ink-soft">{entry.degree}</p>
            </div>
            <p className="font-sans text-[0.8125rem] text-muted tabular-nums sm:pt-[0.45rem] sm:text-right">
              {entry.date}
            </p>
            {entry.details && entry.details.length > 0 && (
              <ul className="mt-2 space-y-1 font-sans text-[0.9rem] leading-relaxed text-ink-soft sm:col-span-2">
                {entry.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Previous experience">
      <p className="max-w-[40rem] text-ink-soft">{experienceIntro}</p>
      <ul className="mt-6 divide-y divide-line border-y border-line font-sans text-[0.9375rem]">
        {experience.map((entry) => (
          <li
            key={`${entry.organization}-${entry.role}-${entry.date}`}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-0.5 py-3.5 sm:grid-cols-[8rem_minmax(0,1fr)_auto]"
          >
            <span className="font-medium text-ink">{entry.organization}</span>
            <span className="order-last col-span-2 text-ink-soft sm:order-none sm:col-span-1">
              {entry.role}
              {entry.location && <span className="text-muted">, {entry.location}</span>}
              {entry.description && (
                <span className="mt-1 block text-[0.875rem] text-muted">{entry.description}</span>
              )}
            </span>
            <span className="text-right text-[0.875rem] text-muted tabular-nums">
              {entry.date}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
