import type { EducationEntry, ExperienceEntry } from "./types";

export const education: EducationEntry[] = [
  {
    institution: "ETH Zürich",
    degree: "MSc Computer Science — Major in Machine Intelligence",
    date: "September 2025 – January 2028 (expected)",
  },
  {
    institution: "Sabancı University",
    degree: "BSc Computer Science and Engineering & Industrial Engineering",
    date: "September 2019 – January 2025",
  },
];

export const experienceIntro =
  "Industry internships in software engineering and applied machine learning.";

/**
 * Most recent first, as in the CV.
 * Add an optional one-line `description` to any entry to show it under the role.
 */
export const experience: ExperienceEntry[] = [
  { organization: "Prometeia", role: "Machine Learning Engineer Intern", date: "2024–2025" },
  { organization: "Google", role: "Software Engineering Intern", location: "London", date: "2024" },
  { organization: "Siemens", role: "Software Engineering Intern", date: "2023–2024" },
  { organization: "Google", role: "STEP Intern", location: "Zürich", date: "2023" },
];
