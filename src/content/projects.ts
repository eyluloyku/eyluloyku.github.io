import type { Project } from "./types";

/**
 * Research projects, in display order. To add one, copy an entry and edit it.
 * Entries are kept minimal: title, affiliation and role, keywords and links.
 */
export const projects: Project[] = [
  {
    id: "3d-reconstruction-tracking",
    title: "Feed-Forward 3D Object Reconstruction and Tracking",
    institution: "ETH Zürich",
    group: "Computer Vision and Geometry Lab",
    role: "Semester project",
    date: "September 2026 – Present",
    ongoing: true,
    tags: ["6D pose estimation", "Superquadrics", "Point clouds"],
  },
  {
    id: "llm-tutors",
    title: "Understanding and Improving LLM Tutors Across Learner Types",
    institution: "ETH Zürich",
    group: "Research on Learning and Instruction Group",
    role: "Research assistant",
    date: "January 2026 – Present",
    ongoing: true,
    status: "Paper in preparation",
    tags: ["LLMs", "SFT", "DPO", "LLM-as-judge"],
  },
  {
    id: "ttar",
    title: "Test-Time Anchor Refinement for Monocular Depth Estimation",
    date: "February – June 2026",
    tags: ["Monocular depth", "Test-time adaptation", "PyTorch", "LoRA"],
    links: [{ label: "Code", href: "https://github.com/eyluloyku/TTAR" }],
  },
  {
    id: "superquadric-planning",
    title: "Robotic Path Planning with Superquadric Primitives",
    date: "March – June 2026",
    tags: ["Superquadrics", "Collision checking", "NVIDIA Warp", "cuRobo"],
    links: [{ label: "Code", href: "https://github.com/hplytnikas/curobo-sq" }],
  },
];
