import { projects } from "@/content/projects";
import type { Project } from "@/content/types";
import { DotList } from "./DotList";
import { MaybeLinkText } from "./MaybeLinkText";
import { Section } from "./Section";

export function Projects() {
  return (
    <Section id="projects" title="Research experience">
      <div className="divide-y divide-line">
        {projects.map((project) => (
          <ProjectEntry key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}

function ProjectEntry({ project }: { project: Project }) {
  const titleId = `project-${project.id}-title`;

  return (
    <article
      id={`project-${project.id}`}
      aria-labelledby={titleId}
      className="py-7 first:pt-0 last:pb-0"
    >
      <p className="font-sans text-[0.8125rem] text-muted tabular-nums">
        {project.date}
        {project.status && (
          <>
            <span aria-hidden="true"> · </span>
            <span className="sr-only">, </span>
            <span className="text-accent">{project.status}</span>
          </>
        )}
      </p>
      <h3
        id={titleId}
        className="mt-1.5 font-serif text-[1.3rem] leading-[1.3] tracking-[-0.008em] text-balance text-ink sm:text-[1.4rem]"
      >
        {project.title}
      </h3>
      {(project.institution || project.role) && (
        <p className="mt-1.5 font-sans text-[0.875rem] leading-relaxed text-ink-soft">
          {[project.institution, project.group].filter(Boolean).join(" — ")}
          {project.institution && project.role && (
            <span aria-hidden="true" className="hidden text-muted sm:inline">
              {" · "}
            </span>
          )}
          {project.role && (
            <span className="block text-muted sm:inline">
              <span className="sr-only">, </span>
              {project.role}
            </span>
          )}
        </p>
      )}

      <div className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-1 font-sans text-[0.8125rem] text-muted">
        <DotList items={project.tags} />
        {project.links?.map((link) => (
          <MaybeLinkText key={link.label} link={link} className="text-ink">
            {link.label}
            <span aria-hidden="true"> ↗</span>
          </MaybeLinkText>
        ))}
      </div>
    </article>
  );
}

