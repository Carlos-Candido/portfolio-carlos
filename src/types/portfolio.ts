export const projectVisuals = {
  workshop: "workshop",
  hospital: "hospital",
  civic: "civic",
} as const;

export type ProjectVisual =
  (typeof projectVisuals)[keyof typeof projectVisuals];

export type ConfigurableLink = Readonly<{
  label: string;
  href: string;
}>;

export type Education = Readonly<{
  course: string;
  institution: string;
  status: string;
}>;

export type TimelineItem = Readonly<{
  title: string;
  description: string;
  status: string;
}>;

export type TechnologyGroup = Readonly<{
  category: string;
  description: string;
  items: readonly string[];
}>;

export type ProjectLink = Readonly<{
  label: string;
  href: string;
}>;

export type Project = Readonly<{
  slug: string;
  name: string;
  shortName: string;
  type: string;
  tagline: string;
  overview: string;
  context: string;
  problem: string;
  solution: string;
  architecture: readonly string[];
  technologies: readonly string[];
  modules: readonly string[];
  challenges: readonly string[];
  nextSteps: readonly string[];
  status: string;
  visual: ProjectVisual;
  github: ProjectLink;
  demo: ProjectLink | null;
}>;
