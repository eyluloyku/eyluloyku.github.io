import { nowGroups, nowIntro, nowUpdated, showNow } from "@/content/now";
import type { NowItem } from "@/content/types";
import { cn } from "@/lib/utils";
import { Section } from "./Section";

export function Now() {
  if (!showNow) return null;

  // Empty groups are only visible locally (see src/content/now.ts).
  const groups = nowGroups.filter(
    (group) => group.items.length > 0 || process.env.NODE_ENV === "development",
  );

  return (
    <Section id="now" title="Now">
      <p className="font-serif text-[0.95rem] text-muted italic">{nowIntro}</p>

      <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-9 sm:grid-cols-2">
        {groups.map((group) => (
          <div key={group.label}>
            <h3 className="font-serif text-[1.1rem] leading-snug text-accent italic">
              {group.label}
            </h3>
            {group.items.length > 0 ? (
              <ul className="mt-2.5 space-y-2">
                {group.items.map((item) => (
                  <li key={item.title} className="text-[1.0625rem] leading-snug text-ink">
                    <ItemTitle item={item} italic={group.kind === "works"} />
                    {item.detail && (
                      <>
                        {" "}
                        {/* inline-block: the detail moves to the next line as a unit */}
                        <span className="inline-block font-sans text-[0.84rem] text-muted">
                          — {item.detail}
                        </span>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p
                className="placeholder-link mt-2.5 inline-block font-sans text-[0.84rem]"
                title="Only shown during local development"
              >
                {group.hint}
              </p>
            )}
          </div>
        ))}
      </div>

      <p className="mt-10 font-sans text-[0.8125rem] text-muted">Updated {nowUpdated}</p>
    </Section>
  );
}

function ItemTitle({ item, italic }: { item: NowItem; italic: boolean }) {
  const className = cn(italic && "italic");
  return item.href ? (
    <a href={item.href} className={cn("link", className)}>
      {item.title}
    </a>
  ) : (
    <span className={className}>{item.title}</span>
  );
}
