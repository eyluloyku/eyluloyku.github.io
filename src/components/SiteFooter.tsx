import { profile } from "@/content/profile";

/** Rendered at build time, so "Last updated" reflects the latest build. */
export function SiteFooter() {
  const built = new Date();
  const updated = built.toLocaleDateString("en-GB", { month: "long", year: "numeric" });

  return (
    <footer className="container-page">
      <div className="flex flex-col gap-1 border-t border-line py-10 font-sans text-[0.8125rem] text-muted sm:flex-row sm:justify-between">
        <p>
          © {built.getFullYear()} {profile.name}
        </p>
        <p>Last updated {updated}</p>
      </div>
    </footer>
  );
}
