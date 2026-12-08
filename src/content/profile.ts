import { showNow } from "./now";
import portrait from "./portrait.jpg";
import type { ContactLink, NavItem } from "./types";

export const profile = {
  name: "Eylül Öykü Şen",
  givenName: "Eylül Öykü",
  familyName: "Şen",
  /** How your name appears in author lists; it is highlighted in publications. */
  authorName: "E. Ö. Şen",
  role: "Machine Learning Researcher",
  affiliation: "MSc Computer Science, ETH Zürich",
  intro:
    "I am a master’s student in Computer Science at ETH Zürich, interested in developing machine learning methods that enable scientific discovery. My research interests lie at the intersection of generative models, computer vision, model reliability, and scientific machine learning.",
  /** Used for search engines and link previews. */
  description:
    "MSc Computer Science student at ETH Zürich, interested in machine learning methods that enable scientific discovery: generative models, computer vision, model reliability, and scientific machine learning.",
  /** Replace src/content/portrait.jpg to change the photo (4:5, about 640×800). */
  portrait: {
    src: portrait,
    alt: "Portrait of Eylül Öykü Şen",
  },
  cv: {
    // To update the CV, replace public/cv.pdf.
    href: "/cv.pdf",
    downloadName: "Eylul-Oyku-Sen-CV.pdf",
  },
  /** Public URL of the site; used for canonical links and link-preview images. */
  siteUrl: "https://eyluloyku.github.io" as string | null,
};

/**
 * Contact and profile links, in display order.
 * Entries with `href: null` are placeholders; fill in `href` and `display` when available.
 */
export const contactLinks: ContactLink[] = [
  {
    label: "Email",
    href: "mailto:e.oyku.sen@gmail.com",
    display: "e.oyku.sen@gmail.com",
  },
  {
    label: "GitHub",
    href: "https://github.com/eyluloyku",
    display: "github.com/eyluloyku",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/eyluloykusen1/",
    display: "linkedin.com/in/eyluloykusen1",
  },
];

export const contactNote =
  "I am always happy to connect about research and interesting open problems!";

export const navItems: NavItem[] = [
  { label: "About", href: "#about", sections: ["about"] },
  { label: "Research", href: "#research", sections: ["research", "projects"] },
  { label: "Publications", href: "#publications", sections: ["publications"] },
  { label: "Experience", href: "#experience", sections: ["education", "experience"] },
  ...(showNow ? [{ label: "Now", href: "#now", sections: ["now"] } satisfies NavItem] : []),
  { label: "Contact", href: "#contact", sections: ["contact"] },
];
