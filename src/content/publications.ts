import type { Publication } from "./types";

/** Publications, newest first. Your name (profile.authorName) is highlighted automatically. */
export const publications: Publication[] = [
  {
    id: "onaran-2025-pension",
    authors: [
      "E. Onaran",
      "Ö. S. Koyuncu",
      "B. Bocugoz",
      "E. Ö. Şen",
      "G. Atasoy",
      "S. Arslan",
    ],
    title:
      "Event Prediction in Individual Pension Systems: Customer Segmentation, Churn and Cross-Selling in Türkiye",
    venue: "IEEE International Conference on Computer Science and Engineering (UBMK)",
    year: 2025,
    links: [{ label: "Paper", href: "https://ieeexplore.ieee.org/abstract/document/11206809" }],
  },
];
