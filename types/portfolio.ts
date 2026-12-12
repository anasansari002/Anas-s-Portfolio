export const CASE_STUDY_SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "challenge", label: "Challenge" },
  { id: "research", label: "Research and discovery" },
  { id: "strategy", label: "Strategy and ideation" },
  { id: "userExperience", label: "User Experience and user flows" },
  { id: "wireframes", label: "Wireframes and iterations" },
  { id: "visualDesign", label: "Visual Design" },
  { id: "finalSolution", label: "Final Solution" },
  { id: "impact", label: "Impact and outcomes" },
  { id: "reflection", label: "Learnings and reflection" },
] as const;

export type CaseStudySectionId =
  (typeof CASE_STUDY_SECTIONS)[number]["id"];

export type ImageAsset = {
  src: string;
  alt: string;
  caption?: string;
};

export type RichTextSpan = {
  id: string;
  text: string;
  marks?: ("strong" | "emphasis")[];
};

export type RichTextParagraph = {
  id: string;
  spans: RichTextSpan[];
};

export type CaseStudyBlock =
  | {
      id: string;
      type: "richText";
      paragraphs: RichTextParagraph[];
    }
  | {
      id: string;
      type: "image";
      image: ImageAsset;
    }
  | {
      id: string;
      type: "imageGallery";
      images: ImageAsset[];
      caption?: string;
    }
  | {
      id: string;
      type: "metrics";
      metrics: {
        id: string;
        label: string;
        value: string;
        context?: string;
      }[];
    }
  | {
      id: string;
      type: "videoEmbed";
      provider: "youtube" | "vimeo";
      url: string;
      title: string;
      caption?: string;
    }
  | {
      id: string;
      type: "prototypeEmbed";
      provider: "figma" | "framer";
      url: string;
      title: string;
      caption?: string;
    };

export type CaseStudySection = {
  heading: string;
  introduction?: string;
  visible: boolean;
  blocks: CaseStudyBlock[];
};

export type ProjectCaseStudy = Record<CaseStudySectionId, CaseStudySection>;

export type Project = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  coverImage: ImageAsset | null;
  category: string | null;
  industry: string | null;
  role: string | null;
  company: string | null;
  year: number | null;
  team: { name: string | null; role: string }[];
  duration: string | null;
  tools: string[];
  responsibilities: string[];
  featured: boolean;
  displayOrder: number;
  caseStudy: ProjectCaseStudy;
};

export type ExperienceEntry = {
  id: string;
  position: string;
  company: string;
  period: string;
  summary: string;
};
