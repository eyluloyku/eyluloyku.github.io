interface Props {
  id: string;
  title: string;
  children: React.ReactNode;
}

/**
 * A page section with its label in a narrow left column on wide screens
 * and above the content on small ones.
 */
export function Section({ id, title, children }: Props) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId}>
      <div className="container-page">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-y-8 border-t border-line py-16 sm:py-20 lg:grid-cols-[10.5rem_minmax(0,1fr)] lg:gap-x-16 lg:py-24">
          <div>
            <h2 id={headingId} className="eyebrow lg:sticky lg:top-24">
              {title}
            </h2>
          </div>
          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </section>
  );
}
