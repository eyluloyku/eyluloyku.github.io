import Image from "next/image";
import { contactLinks, profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { CvLink } from "./CvLink";
import { MaybeLinkText } from "./MaybeLinkText";

export function Hero() {
  const current = projects.filter((project) => project.ongoing);

  return (
    <section id="about" aria-labelledby="about-heading">
      <div className="container-page pt-10 pb-16 sm:pt-16 sm:pb-20 lg:pt-24 lg:pb-24">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 md:grid-cols-[minmax(0,1fr)_13rem] md:items-start md:gap-12 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-20">
          <div className="md:pt-6 lg:pt-10">
            <h1
              id="about-heading"
              className="font-serif text-[clamp(2.6rem,7vw,4.6rem)] leading-[1.02] font-normal tracking-[-0.022em] text-ink"
            >
              {profile.name}
            </h1>

            <p className="mt-5 font-sans text-[0.95rem] leading-relaxed text-muted">
              <span className="block sm:inline">{profile.role}</span>
              <span aria-hidden="true" className="mx-2.5 hidden text-line sm:inline">
                |
              </span>
              <span className="sr-only">, </span>
              <span className="block sm:inline">{profile.affiliation}</span>
            </p>

            <p className="mt-8 max-w-[38rem] text-[1.2rem] leading-[1.6] text-pretty text-ink-soft sm:text-[1.25rem]">
              {profile.intro}
            </p>

            <ul
              aria-label="Links"
              className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-sans text-[0.9375rem] text-ink"
            >
              {contactLinks.map((link) => (
                <li key={link.label}>
                  <MaybeLinkText link={link} />
                </li>
              ))}
              <li>
                <CvLink className="link" />
              </li>
            </ul>
          </div>

          <div className="order-first w-[8.5rem] sm:w-[10rem] md:order-none md:w-full">
            <Image
              src={profile.portrait.src}
              alt={profile.portrait.alt}
              placeholder="blur"
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 64rem) 16rem, (min-width: 48rem) 13rem, 10rem"
              className="h-auto w-full rounded-[2px] bg-line"
            />
          </div>
        </div>

        {current.length > 0 && (
          <aside
            aria-labelledby="currently-heading"
            className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-y-4 border-t border-line pt-6 lg:mt-20 lg:grid-cols-[10.5rem_minmax(0,1fr)] lg:gap-x-16"
          >
            <h2 id="currently-heading" className="eyebrow lg:pt-0.5">
              Current projects
            </h2>
            <ul className="grid gap-5 sm:grid-cols-2 sm:gap-10">
              {current.map((project) => (
                <li key={project.id}>
                  <a
                    href={`#project-${project.id}`}
                    className="block text-[1.02rem] leading-snug text-ink transition-colors hover:text-accent"
                  >
                    {project.title}
                  </a>
                  {project.group && (
                    <p className="mt-1 font-sans text-[0.8125rem] leading-snug text-muted">
                      {project.group}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </section>
  );
}
