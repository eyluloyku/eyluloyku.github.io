/**
 * A link whose URL may not be known yet.
 * Set `href` to `null` to render a clearly marked, non-clickable placeholder.
 */
export interface MaybeLink {
  label: string;
  href: string | null;
}

export interface ContactLink extends MaybeLink {
  /** Text shown in the contact list, e.g. "github.com/username". Falls back to the URL. */
  display: string | null;
}

export interface NavItem {
  label: string;
  /** In-page anchor the link scrolls to. */
  href: `#${string}`;
  /** Section ids that highlight this item while they are on screen. */
  sections: string[];
}

export interface ResearchTheme {
  id: string;
  title: string;
  summary: string;
  topics: string[];
  /** Ids of entries in `projects.ts` that relate to this theme. */
  relatedProjects: string[];
  /** Shown instead of related projects, e.g. for a future direction. */
  note?: string;
}

export interface Project {
  /** Used for the anchor `#project-<id>`; keep it stable once published. */
  id: string;
  title: string;
  institution?: string;
  group?: string;
  /** Your role, e.g. "Research assistant" or "Semester project, supervised by …". */
  role?: string;
  /** Written exactly as it should appear, e.g. "February – June 2026". */
  date: string;
  /** Ongoing projects are listed under "Currently" in the introduction. */
  ongoing?: boolean;
  /** Publication status, e.g. "Paper in preparation". */
  status?: string;
  /** A few methods, tools or keywords. */
  tags: string[];
  /** E.g. code, paper or poster. `href: null` renders a placeholder. */
  links?: MaybeLink[];
}

export interface NowItem {
  title: string;
  /** Shown after the title, e.g. the author of a book. */
  detail?: string;
  href?: string;
}

export interface NowGroup {
  label: string;
  /** "works" sets titles in italics, for books, papers or films. */
  kind?: "works";
  /** What belongs here; shown as a hint during `npm run dev` while the group is empty. */
  hint: string;
  items: NowItem[];
}

export interface Publication {
  id: string;
  authors: string[];
  title: string;
  venue: string;
  year: number;
  links: MaybeLink[];
}

export interface EducationEntry {
  institution: string;
  degree: string;
  date: string;
  /** Optional extra lines, e.g. a thesis title. */
  details?: string[];
}

export interface ExperienceEntry {
  organization: string;
  role: string;
  location?: string;
  date: string;
  description?: string;
}
