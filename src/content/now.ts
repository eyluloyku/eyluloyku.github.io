import type { NowGroup } from "./types";

/**
 * The "Now" section: what you are reading, learning and curious about.
 * Keep it short (one to three items per group) and update it every few months.
 *
 * Groups with no items are hidden on the live site, and the whole section and
 * its navigation link disappear if every group is empty. During `npm run dev`
 * empty groups show a hint instead, so you can see where things go.
 */

/** The month you last edited this list. */
export const nowUpdated = "December 2026";

export const nowIntro = "What I’m reading, learning and curious about at the moment.";

export const nowGroups: NowGroup[] = [
  {
    label: "Reading",
    kind: "works",
    hint: "A book or paper, with its author",
    items: [{ title: "The Dawn of Everything", detail: "David Graeber & David Wengrow" }],
  },
  {
    label: "Learning",
    hint: "A subject, language, skill or instrument",
    items: [{ title: "German" }, { title: "Quantum information processing" }],
  },
  {
    label: "Curious about",
    hint: "Questions or topics you keep coming back to",
    items: [
      { title: "Why do the best questions show up when there’s nothing to write them down with?" },
    ],
  },
  {
    label: "Outside research",
    hint: "Hobbies, sports, places",
    items: [{ title: "Kondi" }, { title: "Writing" }, { title: "Origami" }],
  },
];

export const hasNowContent = nowGroups.some((group) => group.items.length > 0);

/** Show the section when it has content, and always while developing locally. */
export const showNow = hasNowContent || process.env.NODE_ENV === "development";
