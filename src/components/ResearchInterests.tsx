import { projects } from "@/content/projects";
import { guidingQuestion, researchNarrative, researchThemes } from "@/content/research";
import { DotList } from "./DotList";
import { Section } from "./Section";

const NUMERALS = ["i", "ii", "iii", "iv", "v", "vi"];

export function ResearchInterests() {
  return (
    <Section id="research" title="Research interests">
      <p className="max-w-[44rem] font-serif text-[clamp(1.5rem,3vw,2.05rem)] leading-[1.28] tracking-[-0.012em] text-balance text-ink">
        {guidingQuestion}
      </p>

      <div className="mt-8 max-w-[40rem] space-y-5 text-pretty text-ink-soft">
        {researchNarrative.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>

      <ol className="mt-12 border-t border-line">
        {researchThemes.map((theme, index) => {
          const related = theme.relatedProjects
            .map((id) => projects.find((project) => project.id === id))
            .filter((project) => project !== undefined);

          return (
            <li
              key={theme.id}
              id={`theme-${theme.id}`}
              className="grid grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-2 border-b border-line py-8 last:border-b-0 last:pb-0 sm:grid-cols-[2.25rem_minmax(0,1fr)]"
            >
              <span aria-hidden="true" className="font-serif text-[1.3rem] leading-[1.35] text-accent italic">
                {NUMERALS[index] ?? index + 1}.
              </span>
              <div>
                <h3 className="font-serif text-[1.35rem] leading-[1.35] tracking-[-0.008em] text-ink">
                  {theme.title}
                </h3>
                <p className="mt-3 max-w-[40rem] text-pretty text-ink-soft">{theme.summary}</p>

                <DotList
                  items={theme.topics}
                  className="mt-4 font-sans text-[0.84rem] leading-relaxed text-ink-soft"
                />

                {related.length > 0 && (
                  <p className="mt-3 font-sans text-[0.84rem] leading-relaxed">
                    <span className="text-muted">Related projects: </span>
                    {related.map((project, i) => (
                      <span key={project.id}>
                        {i > 0 && <span className="text-muted">; </span>}
                        <a href={`#project-${project.id}`} className="link text-accent">
                          {project.title}
                        </a>
                      </span>
                    ))}
                  </p>
                )}
                {theme.note && (
                  <p className="mt-3 font-sans text-[0.84rem] leading-relaxed text-muted italic">
                    {theme.note}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
