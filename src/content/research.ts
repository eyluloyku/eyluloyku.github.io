import type { ResearchTheme } from "./types";

export const guidingQuestion =
  "How can generative models discover scientific structures beyond existing hypotheses while knowing when their discoveries can be trusted?";

export const researchNarrative: string[] = [
  "I think about this question in three connected parts. A model first has to recover structure from observations that are partial, noisy, or indirect. It then has to recognize when new data does not fit what it has learned, and say so rather than fail silently. Only on that basis can it begin to suggest explanations of how a system works that are worth testing.",
  "These are the directions I want to pursue, not areas in which I claim deep expertise. My projects so far touch on the first two; the third is where I hope my research will lead.",
];

export const researchThemes: ResearchTheme[] = [
  {
    id: "hidden-structure",
    title: "Recovering hidden structure",
    summary:
      "Observations are usually incomplete views of something larger: one side of an object, a few measurements of a system. I am interested in generative models that infer the structure behind such views, and in representations compact enough to reason with and build on.",
    topics: [
      "Generative models",
      "3D vision and reconstruction",
      "Learning from incomplete observations",
    ],
    relatedProjects: ["3d-reconstruction-tracking", "superquadric-planning"],
  },
  {
    id: "what-does-not-fit",
    title: "Understanding what does not fit",
    summary:
      "To a model, a genuine discovery and a failure can look alike: both are observations outside what it has seen. I want to understand how models can detect distribution shift, adapt at test time, and estimate their own uncertainty well enough to tell the two apart.",
    topics: [
      "Distribution shift",
      "Test-time adaptation",
      "Uncertainty quantification",
      "Reliable machine learning",
    ],
    relatedProjects: ["ttar", "llm-tutors"],
  },
  {
    id: "how-the-world-works",
    title: "Explaining how the world works",
    summary:
      "Beyond prediction, I am drawn to models that capture the dynamics behind observations, such as physical systems and learned world models, and to the question of how such models might propose hypotheses that researchers would not have formulated on their own.",
    topics: [
      "Scientific machine learning",
      "Physical dynamics and world models",
      "AI for scientific discovery",
    ],
    relatedProjects: [],
  },
];
