"use client";

import { useEffect, useState } from "react";
import { navItems, profile } from "@/content/profile";
import { cn } from "@/lib/utils";
import { CvLink } from "./CvLink";

const sectionIds = navItems.flatMap((item) => item.sections);

/** The nav item whose sections are currently on screen. */
function findActiveHref(): string {
  const threshold = window.innerHeight * 0.35;
  let current = sectionIds[0];

  for (const id of sectionIds) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= threshold) current = id;
  }

  const atBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  if (atBottom) current = sectionIds[sectionIds.length - 1];

  return navItems.find((item) => item.sections.includes(current))?.href ?? navItems[0].href;
}

export function SiteHeader() {
  const [activeHref, setActiveHref] = useState<string>(navItems[0].href);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Track scroll position for the active link and the header rule.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      setActiveHref(findActiveHref());
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  // Close the mobile menu on Escape or when the viewport grows past it.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 48rem)");
    const onChange = () => desktop.matches && setMenuOpen(false);

    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onChange);
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-paper transition-colors duration-200",
        scrolled || menuOpen ? "border-line" : "border-transparent",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <a
          href="#about"
          className="font-serif text-[1.05rem] tracking-[-0.005em] text-ink transition-colors hover:text-accent"
          onClick={() => setMenuOpen(false)}
        >
          {profile.name}
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-6 font-sans text-[0.875rem] lg:gap-7">
            {navItems.map((item) => {
              const active = item.href === activeHref;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={active ? "true" : undefined}
                    className={cn(
                      "relative py-1 transition-colors duration-150",
                      "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-accent after:transition-transform after:duration-200",
                      active
                        ? "text-ink after:scale-x-100"
                        : "text-muted after:scale-x-0 hover:text-ink",
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li>
              <CvLink className="inline-flex items-center gap-1.5 rounded-[3px] border border-ink/70 px-3 py-1.5 text-[0.8125rem] font-medium text-ink transition-colors duration-150 hover:border-ink hover:bg-ink hover:text-paper">
                CV
                <DownloadIcon />
              </CvLink>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-4 md:hidden">
          <CvLink className="inline-flex items-center gap-1.5 rounded-[3px] border border-ink/70 px-2.5 py-1 font-sans text-[0.8125rem] font-medium text-ink transition-colors hover:bg-ink hover:text-paper">
            CV
            <DownloadIcon />
          </CvLink>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
            className="-mr-2 px-2 py-1 font-sans text-[0.875rem] text-ink"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Main"
        hidden={!menuOpen}
        className="border-t border-line md:hidden"
      >
        <ul className="container-page py-3 font-sans text-[1rem]">
          {navItems.map((item) => {
            const active = item.href === activeHref;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={active ? "true" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "block py-2.5 transition-colors",
                    active ? "text-accent" : "text-ink hover:text-accent",
                  )}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}

function DownloadIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      className="h-[0.7rem] w-[0.7rem]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 1.5v6.5M3.25 5.5 6 8.25 8.75 5.5M2 10.5h8" />
    </svg>
  );
}
