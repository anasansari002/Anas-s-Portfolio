import type { PortableTextBlock } from "@portabletext/react";

export const CASE_STUDY_SECTION_TYPES = [
  { value: "overview", title: "Overview" },
  { value: "challenge", title: "Challenge" },
  { value: "research", title: "Research and discovery" },
  { value: "strategy", title: "Strategy and ideation" },
  { value: "userExperience", title: "User experience and flows" },
  { value: "wireframes", title: "Wireframes and iterations" },
  { value: "visualDesign", title: "Visual design" },
  { value: "solution", title: "Final solution" },
  { value: "impact", title: "Impact and outcomes" },
  { value: "reflection", title: "Learnings and reflection" },
  { value: "custom", title: "Additional content" },
] as const;

export type CaseStudySectionType =
  (typeof CASE_STUDY_SECTION_TYPES)[number]["value"];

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
      type: "portableText";
      value: PortableTextBlock[];
    }
  | {
      id: string;
      type: "image";
      image: ImageAsset;
      layout: "contained" | "fullWidth";
    }
  | {
      id: string;
      type: "textImage";
      content: PortableTextBlock[];
      image: ImageAsset;
      imagePosition: "left" | "right";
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
      type: "quote";
      quote: string;
      attribution: string;
      role: string | null;
      company: string | null;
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
      provider: "figma" | "other";
      url: string;
      title: string;
      caption?: string;
    };

export type CaseStudySection = {
  id: string;
  sectionType: CaseStudySectionType;
  heading: string;
  introduction?: string;
  visible: boolean;
  blocks: CaseStudyBlock[];
};

export type ProjectCaseStudy = CaseStudySection[];

export type Project = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  coverImage: ImageAsset | null;
  category: string | null;
  industry: string | null;
  liveUrl: string | null;
  role: string | null;
  company: string | null;
  year: number | null;
  seo?: {
    title: string | null;
    description: string | null;
  } | null;
  team: { name: string | null; role: string }[];
  duration: string | null;
  tools: string[];
  responsibilities: string[];
  relatedProjects: ProjectSummary[];
  caseStudy: ProjectCaseStudy;
};

export type ProjectSummary = Pick<
  Project,
  | "id"
  | "slug"
  | "title"
  | "shortDescription"
  | "coverImage"
  | "category"
  | "role"
  | "year"
>;

export type FeaturedProjectSummary = {
  referenceId: string;
  project: ProjectSummary | null;
};

export type ExperienceEntry = {
  id: string;
  position: string;
  company: string;
  period: string;
  summary: string;
  responsibilities?: string[];
};

export type SkillEntry = {
  id: string;
  name: string;
  category: string;
  proficiency: number | null;
  description: string | null;
  serviceVisual?: ImageAsset | null;
  supportingContent?: string | null;
  tags?: string[];
  relatedProjects?: ProjectSummary[];
};

export type Profile = {
  id: string;
  name: string;
  professionalTitle: string;
  introduction: string;
  biography: PortableTextBlock[];
  profileImage: ImageAsset | null;
  cvUrl: string | null;
  contact: {
    email: string;
    location: string | null;
    availability: string | null;
  };
  tools: { id: string; name: string; category: string | null }[];
  education: {
    id: string;
    institution: string;
    qualification: string;
    fieldOfStudy: string;
    startYear: number;
    endYear: number | null;
    currentlyStudying: boolean;
    description: string | null;
    credentialUrl: string | null;
  }[];
  certifications: {
    id: string;
    name: string;
    issuingOrganization: string;
    issueDate: string;
    expiryDate: string | null;
    credentialId: string | null;
    credentialUrl: string | null;
  }[];
  designApproach: { id: string; title: string; description: string }[];
  workingPrinciples: { id: string; title: string; description: string }[];
};

export type TestimonialEntry = {
  id: string;
  person: string;
  position: string;
  company: string;
  quote: string;
  image: ImageAsset | null;
};

export type PortfolioMetric = {
  id: string;
  value: string;
  label: string;
  context: string | null;
  projectTitle: string;
  secondaryValue?: string;
  secondaryLabel?: string;
};

export type InsightEntry = {
  id: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  href: string;
  image: ImageAsset | null;
};

export type FaqEntry = {
  id: string;
  question: string;
  answer: string;
  category?: "Process" | "Technical" | "Business";
};

export type PartnerLogoEntry = {
  id: string;
  name: string;
  image: ImageAsset;
  href: string | null;
};

export type SocialPlatform =
  | "LinkedIn"
  | "Behance"
  | "Dribbble"
  | "GitHub"
  | "Instagram"
  | "X";

export type SiteSettings = {
  id: string;
  navigation: { id: string; label: string; href: string }[];
  partnerLogos: PartnerLogoEntry[];
  faqs: FaqEntry[];
  socialLinks: {
    id: string;
    platform: SocialPlatform;
    url: string;
  }[];
  seoDefaults: {
    title: string | null;
    description: string | null;
  };
  contactCtaTitle: string | null;
  contactCtaDescription: string | null;
  footerNote: string | null;
};
