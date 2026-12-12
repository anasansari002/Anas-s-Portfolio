import {
  type CaseStudySection,
  type ExperienceEntry,
  type Project,
  type ProjectCaseStudy,
} from "@/types/portfolio";

function createPlaceholderSection(
  id: string,
  heading: string,
): CaseStudySection {
  return {
    heading,
    visible: true,
    blocks: [
      {
        id: `${id}-placeholder`,
        type: "richText",
        paragraphs: [
          {
            id: `${id}-paragraph`,
            spans: [
              {
                id: `${id}-text`,
                text: `${heading} content placeholder.`,
              },
            ],
          },
        ],
      },
    ],
  };
}

const placeholderCaseStudy = {
  overview: createPlaceholderSection("overview", "Overview"),
  challenge: createPlaceholderSection("challenge", "Challenge"),
  research: createPlaceholderSection("research", "Research and discovery"),
  strategy: createPlaceholderSection("strategy", "Strategy and ideation"),
  userExperience: createPlaceholderSection(
    "user-experience",
    "User Experience and user flows",
  ),
  wireframes: createPlaceholderSection(
    "wireframes",
    "Wireframes and iterations",
  ),
  visualDesign: createPlaceholderSection("visual-design", "Visual Design"),
  finalSolution: createPlaceholderSection(
    "final-solution",
    "Final Solution",
  ),
  impact: createPlaceholderSection("impact", "Impact and outcomes"),
  reflection: createPlaceholderSection(
    "reflection",
    "Learnings and reflection",
  ),
} satisfies ProjectCaseStudy;

const projects: Project[] = Array.from({ length: 6 }, (_, index) => {
  const projectNumber = String(index + 1).padStart(2, "0");

  return {
    id: `placeholder-project-${projectNumber}`,
    slug: `project-placeholder-${projectNumber}`,
    title: `Project ${projectNumber} placeholder`,
    shortDescription: "Short description placeholder.",
    coverImage: null,
    category: null,
    industry: null,
    role: null,
    company: null,
    year: null,
    team: [],
    duration: null,
    tools: [],
    responsibilities: [],
    featured: true,
    displayOrder: index,
    caseStudy: placeholderCaseStudy,
  };
});

const projectSlugs = new Set(projects.map((project) => project.slug));

if (projectSlugs.size !== projects.length) {
  throw new Error("Local project slugs must be unique.");
}

const experiences: ExperienceEntry[] = [
  {
    id: "experience-placeholder",
    position: "Position placeholder",
    company: "Company placeholder",
    period: "Employment dates placeholder",
    summary: "Responsibilities placeholder",
  },
];

export async function getProjects(): Promise<Project[]> {
  return [...projects].sort((a, b) => a.displayOrder - b.displayOrder);
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const availableProjects = await getProjects();

  return availableProjects
    .filter((project) => project.featured)
    .slice(0, 6);
}

export async function getProjectBySlug(
  slug: string,
): Promise<Project | null> {
  const project = projects.find((item) => item.slug === slug);
  return project ?? null;
}

export async function getExperienceEntries(): Promise<ExperienceEntry[]> {
  return [...experiences];
}
