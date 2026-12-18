import type { PortableTextBlock } from "@portabletext/react";
import type {
  ExperienceEntry,
  ImageAsset,
  InsightEntry,
  PortfolioMetric,
  Profile,
  Project,
  CaseStudySection,
  ProjectCaseStudy,
  ProjectSummary,
  SiteSettings,
  SkillEntry,
  TestimonialEntry,
} from "@/types/portfolio";

const demoImage = (label: string, hue: number): ImageAsset => {
  const artwork = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800">
      <rect width="1200" height="800" fill="#f4f0e9"/>
      <rect x="72" y="72" width="1056" height="656" fill="hsl(${hue} 32% 82%)"/>
      <circle cx="850" cy="370" r="220" fill="hsl(${(hue + 36) % 360} 30% 68%)"/>
      <rect x="160" y="196" width="370" height="32" fill="#fffdf8"/>
      <rect x="160" y="258" width="270" height="18" fill="#fffdf8" opacity=".72"/>
      <text x="160" y="620" fill="#242424" font-family="Arial, sans-serif" font-size="46" font-weight="700">DEMO PREVIEW</text>
      <text x="160" y="670" fill="#454545" font-family="Arial, sans-serif" font-size="22">${label}</text>
    </svg>
  `;

  return {
    src: `data:image/svg+xml,${encodeURIComponent(artwork)}`,
    alt: `Fictional demo artwork for ${label}`,
    caption: "Generated preview artwork - fictional demo content.",
  };
};

function portableTextBlock(
  key: string,
  text: string,
  style: "normal" | "h3" | "h4" | "blockquote" = "normal",
): PortableTextBlock {
  return {
    _key: key,
    _type: "block",
    style,
    markDefs: [],
    children: [
      {
        _key: `${key}-span`,
        _type: "span",
        text,
        marks: [],
      },
    ],
  };
}

function demoOverviewText(projectTitle: string): PortableTextBlock[] {
  return [
    {
      _key: "demo-overview-paragraph",
      _type: "block",
      style: "normal",
      markDefs: [
        {
          _key: "demo-reference",
          _type: "linkAnnotation",
          href: "https://example.invalid/demo-reference",
          openInNewTab: false,
        },
      ],
      children: [
        {
          _key: "demo-overview-plain",
          _type: "span",
          text: `${projectTitle} is a fictional concept created to preview this portfolio layout. `,
          marks: [],
        },
        {
          _key: "demo-overview-strong",
          _type: "span",
          text: "No client work or real research is represented.",
          marks: ["strong"],
        },
      ],
    },
    portableTextBlock(
      "demo-overview-heading",
      "How to read this sample",
      "h3",
    ),
    {
      _key: "demo-overview-list-item",
      _type: "block",
      style: "normal",
      listItem: "bullet",
      level: 1,
      markDefs: [],
      children: [
        {
          _key: "demo-overview-list-span",
          _type: "span",
          text: "The narrative is illustrative and fictional.",
          marks: ["em"],
        },
      ],
    },
    {
      _key: "demo-overview-ordered-item",
      _type: "block",
      style: "normal",
      listItem: "number",
      level: 1,
      markDefs: [],
      children: [
        {
          _key: "demo-overview-ordered-span",
          _type: "span",
          text: "Replace each sample with verified project information.",
          marks: [],
        },
      ],
    },
    {
      _key: "demo-overview-link",
      _type: "block",
      style: "normal",
      markDefs: [
        {
          _key: "demo-overview-link-mark",
          _type: "linkAnnotation",
          href: "https://example.invalid/demo-reference",
          openInNewTab: false,
        },
      ],
      children: [
        {
          _key: "demo-overview-link-span",
          _type: "span",
          text: "Fictional reference link",
          marks: ["demo-overview-link-mark"],
        },
      ],
    },
  ];
}

function section(
  sectionType: CaseStudySection["sectionType"],
  heading: string,
  introduction: string,
  blocks: CaseStudySection["blocks"],
): CaseStudySection {
  return {
    id: `demo-${sectionType}`,
    sectionType,
    heading,
    introduction,
    visible: true,
    blocks,
  };
}

function createDemoCaseStudy(
  projectTitle: string,
  projectIndex: number,
): ProjectCaseStudy {
  const prefix = `demo-${projectIndex + 1}`;
  const hue = 24 + projectIndex * 42;
  const sampleParagraph = (sectionName: string) => ({
    id: `${prefix}-${sectionName}`,
    type: "portableText" as const,
    value: [
      portableTextBlock(
        `${prefix}-${sectionName}-text`,
        `This fictional ${sectionName} section demonstrates how ${projectTitle} could be documented. Replace it with verified project details before publishing real work.`,
      ),
    ],
  });
  const sampleMetric = {
    id: `${prefix}-metric`,
    type: "metrics" as const,
    metrics: [
      {
        id: `${prefix}-metric-example`,
        value: "Illustrative",
        label: "Sample artifact",
        context: "Fictional content only; no measurement or outcome is claimed.",
      },
    ],
  };

  const sections: ProjectCaseStudy = [
    section(
      "overview",
      "Overview",
      `Fictional concept for ${projectTitle}; included only to preview the case-study structure.`,
      [
        {
          id: `${prefix}-overview`,
          type: "portableText",
          value: demoOverviewText(projectTitle),
        },
      ],
    ),
    section(
      "challenge",
      "Challenge",
      "A hypothetical prompt gives this sample narrative a clear starting point.",
      [sampleParagraph("challenge")],
    ),
    section(
      "research",
      "Research and discovery",
      "This section shows a possible research plan; no participants or real research are represented.",
      [
        {
          id: `${prefix}-research-image`,
          type: "image",
          image: demoImage(`${projectTitle} research map`, hue),
          layout: "contained",
        },
        sampleMetric,
      ],
    ),
    section(
      "strategy",
      "Strategy and ideation",
      "Illustrative directions are shown as examples, not as findings from a real project.",
      [
        {
          id: `${prefix}-strategy-gallery`,
          type: "imageGallery",
          images: [
            demoImage(`${projectTitle} concept one`, hue + 8),
            demoImage(`${projectTitle} concept two`, hue + 18),
          ],
          caption: "Fictional concept directions for layout preview only.",
        },
      ],
    ),
    section(
      "userExperience",
      "User Experience and user flows",
      "A sample task flow demonstrates where an approved video embed can appear.",
      projectIndex === 0
        ? [
            {
              id: `${prefix}-video`,
              type: "videoEmbed",
              provider: "youtube",
              url: "https://youtu.be/00000000000",
              title: "Fictional demo video placeholder",
              caption:
                "Preview embed only; this placeholder is not a real project video.",
            },
          ]
        : [sampleParagraph("user-experience")],
    ),
    section(
      "wireframes",
      "Wireframes and iterations",
      "These generated visuals stand in for low-fidelity sample screens.",
      [
        {
          id: `${prefix}-wireframe-image`,
          type: "image",
          image: demoImage(`${projectTitle} wireframe`, hue + 24),
          layout: "fullWidth",
        },
      ],
    ),
    section(
      "visualDesign",
      "Visual Design",
      "A fictional visual direction previews the layout without suggesting shipped product work.",
      projectIndex === 0
        ? [
            {
              id: `${prefix}-visual-text-image`,
              type: "textImage",
              content: [
                portableTextBlock(
                  `${prefix}-visual-text`,
                  `This fictional text-and-image block demonstrates a layout that editors can position either side of the copy for ${projectTitle}.`,
                ),
              ],
              image: demoImage(`${projectTitle} visual direction`, hue + 30),
              imagePosition: "right",
            },
          ]
        : [sampleParagraph("visual-design")],
    ),
    section(
      "solution",
      "Final Solution",
      "The prototype frame is illustrative and is not connected to a real design file.",
      projectIndex === 0
        ? [
            {
              id: `${prefix}-prototype`,
              type: "prototypeEmbed",
              provider: "figma",
              url: "https://www.figma.com/proto/demo-preview-only/sample",
              title: "Fictional prototype placeholder",
              caption:
                "Preview embed only; no working prototype or client file is linked.",
            },
          ]
        : [sampleParagraph("final-solution")],
    ),
    section(
      "impact",
      "Impact and outcomes",
      "No launch, user outcome, or measurable business result is claimed in this demo.",
      [sampleMetric],
    ),
    section(
      "reflection",
      "Learnings and reflection",
      "Replace this prompt with verified learnings from real work when ready.",
      [sampleParagraph("reflection")],
    ),
  ];

  if (projectIndex % 3 === 1) return sections.slice(0, 7);
  if (projectIndex % 3 === 2) {
    const sectionTypes = new Set<CaseStudySection["sectionType"]>([
      "overview",
      "challenge",
      "visualDesign",
      "impact",
    ]);
    return sections.filter(({ sectionType }) =>
      sectionTypes.has(sectionType),
    );
  }

  return sections;
}

const projectDrafts = [
  {
    title: "Demo Project 01 - Insight Library",
    slug: "demo-insight-library",
    shortDescription:
      "A fictional concept for organizing research notes and project references.",
    category: "Product Design",
  },
  {
    title: "Demo Project 02 - Service Planner",
    slug: "demo-service-planner",
    shortDescription:
      "A sample service flow for planning appointments in a fictional community.",
    category: "UX Design",
  },
  {
    title: "Demo Project 03 - Stockroom",
    slug: "demo-stockroom",
    shortDescription:
      "A fictional inventory workspace concept for reviewing sample stock activity.",
    category: "UI Design",
  },
  {
    title: "Demo Project 04 - Route Companion",
    slug: "demo-route-companion",
    shortDescription:
      "A hypothetical transit companion concept for comparing everyday routes.",
    category: "Web Design",
  },
  {
    title: "Demo Project 05 - Learning Dashboard",
    slug: "demo-learning-dashboard",
    shortDescription:
      "A sample dashboard concept for a fictional learning platform.",
    category: "Product Design",
  },
  {
    title: "Demo Project 06 - Component Library",
    slug: "demo-component-library",
    shortDescription:
      "A fictional design-system exercise showing sample tokens and components.",
    category: "Design Systems",
  },
] as const;

export const DEMO_PROJECTS: Project[] = projectDrafts.map(
  (draft, projectIndex) => ({
    id: `demo-project-${projectIndex + 1}`,
    slug: draft.slug,
    title: draft.title,
    shortDescription: draft.shortDescription,
    coverImage: demoImage(draft.title, 24 + projectIndex * 42),
    category: draft.category,
    industry: "Fictional digital service",
    liveUrl: null,
    role: "Demo product designer",
    company: "Fictional concept - not client work",
    year: 2025,
    seo: {
      title: draft.title,
      description: draft.shortDescription,
    },
    team: [{ name: "Fictional collaborator", role: "Demo team member" }],
    duration: "Illustrative timeline only",
    tools: ["Figma", "FigJam"],
    responsibilities: [
      "Sample product framing",
      "Illustrative interaction design",
    ],
    relatedProjects: [],
    caseStudy: createDemoCaseStudy(draft.title, projectIndex),
  }),
);

export const DEMO_PROJECT_SUMMARIES: ProjectSummary[] = DEMO_PROJECTS.map(
  ({
    id,
    slug,
    title,
    shortDescription,
    coverImage,
    category,
    role,
    year,
  }) => ({
    id,
    slug,
    title,
    shortDescription,
    coverImage,
    category,
    role,
    year,
  }),
);

export const DEMO_PROJECT_METRICS: PortfolioMetric[] = DEMO_PROJECTS.flatMap(
  (project) =>
    project.caseStudy
      .filter(({ sectionType }) => sectionType === "impact")
      .flatMap(({ blocks }) =>
        blocks.flatMap((block) =>
          block.type === "metrics"
            ? block.metrics.map((metric) => ({
                ...metric,
                context: metric.context ?? null,
                projectTitle: project.title,
              }))
            : [],
        ),
      ),
);

export const DEMO_INSIGHTS: InsightEntry[] = [];

export const DEMO_PROFILE: Profile = {
  id: "demo-profile",
  name: "Fictional Demo Profile",
  professionalTitle: "Product Designer - Demo Preview",
  introduction:
    "This fictional profile exists only to preview the portfolio layout and does not describe the site owner.",
  biography: [
    portableTextBlock(
      "demo-profile-biography",
      "Replace this sample biography with your own verified experience and perspective.",
    ),
  ],
  profileImage: demoImage("Fictional demo profile", 190),
  cvUrl: null,
  contact: {
    email: "",
    location: "Fictional demo location",
    availability: "Demo preview only - not a real availability statement.",
  },
  tools: [
    { id: "demo-tool-design", name: "Figma", category: "Interface design" },
    { id: "demo-tool-collaboration", name: "FigJam", category: "Workshops" },
  ],
  education: [
    {
      id: "demo-education",
      institution: "Fictional Design Institute",
      qualification: "Sample Design Degree",
      fieldOfStudy: "Product design",
      startYear: 2020,
      endYear: 2024,
      currentlyStudying: false,
      description: "Fictional education record for layout preview only.",
      credentialUrl: null,
    },
  ],
  certifications: [],
  designApproach: [
    {
      id: "demo-approach-discovery",
      title: "Frame the question",
      description:
        "A fictional example of making the problem and assumptions explicit.",
    },
    {
      id: "demo-approach-prototype",
      title: "Explore a direction",
      description:
        "A sample process step for showing how concepts might be compared.",
    },
  ],
  workingPrinciples: [
    {
      id: "demo-principle-evidence",
      title: "Separate evidence from assumptions",
      description:
        "A fictional principle included to demonstrate the profile layout.",
    },
  ],
};

export const DEMO_EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: "demo-experience",
    position: "Sample Product Designer",
    company: "Fictional Demo Studio",
    period: "Illustrative timeline",
    summary:
      "This fictional role exists only to preview the experience component; it is not employment history.",
    responsibilities: [
      "Sample responsibility for layout preview",
      "Fictional collaboration example",
    ],
  },
];

export const DEMO_SKILLS: SkillEntry[] = [
  {
    id: "demo-skill-research",
    name: "Research planning",
    category: "Discovery",
    proficiency: null,
    description: "Fictional sample skill; not a verified proficiency claim.",
  },
  {
    id: "demo-skill-flows",
    name: "Interaction flows",
    category: "Experience design",
    proficiency: null,
    description: "Fictional sample skill for preview content only.",
  },
  {
    id: "demo-skill-systems",
    name: "Interface systems",
    category: "Visual design",
    proficiency: null,
    description: "Fictional sample skill for preview content only.",
  },
];

export const DEMO_TESTIMONIALS: TestimonialEntry[] = [];

export const DEMO_SITE_SETTINGS: SiteSettings = {
  id: "demo-site-settings",
  navigation: [
    { id: "demo-nav-home", label: "Home", href: "/" },
    { id: "demo-nav-services", label: "Services", href: "/services" },
    { id: "demo-nav-work", label: "Projects", href: "/work" },
    { id: "demo-nav-about", label: "About Us", href: "/about" },
  ],
  partnerLogos: [],
  faqs: [],
  socialLinks: [],
  seoDefaults: {
    title: "Demo Portfolio Preview",
    description: "Fictional portfolio content for local preview only.",
  },
  contactCtaTitle: "Demo contact preview",
  contactCtaDescription:
    "This contact section contains fictional sample content only.",
  footerNote: "DEMO CONTENT - Fictional preview only; not actual work.",
};
