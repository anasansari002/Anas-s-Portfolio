import {
  toPlainText,
  type PortableTextBlock,
} from "@portabletext/react";

import { CASE_STUDY_SECTION_TYPES } from "@/types/portfolio";
import type {
  ExperienceEntriesQueryResult,
  FeaturedProjectSummariesQueryResult,
  InsightsQueryResult,
  ProfileQueryResult,
  PortfolioMetricsQueryResult,
  ProjectBySlugQueryResult,
  ProjectSummariesQueryResult,
  SiteSettingsQueryResult,
  SkillsQueryResult,
  TestimonialsQueryResult,
} from "@/sanity.types";
import type {
  CaseStudyBlock,
  CaseStudySection,
  ExperienceEntry,
  FeaturedProjectSummary,
  ImageAsset,
  InsightEntry,
  Profile,
  PortfolioMetric,
  Project,
  ProjectCaseStudy,
  ProjectSummary,
  CaseStudySectionType,
  SiteSettings,
  SkillEntry,
  TestimonialEntry,
} from "@/types/portfolio";

type FullProjectResponse = NonNullable<ProjectBySlugQueryResult>;
type ProjectSectionResponse = NonNullable<
  FullProjectResponse["caseStudy"]["sections"]
>[number];
type ProjectSectionContentResponse = Omit<ProjectSectionResponse, "_key">;
type ProjectBlockResponse = NonNullable<
  NonNullable<ProjectSectionResponse>["blocks"]
>[number];
type ProfileResponse = NonNullable<ProfileQueryResult>;
type PortableTextResponseBlock = NonNullable<
  ProfileResponse["biography"]
>[number];
type FeaturedProjectResponse = NonNullable<
  FeaturedProjectSummariesQueryResult
>[number]["project"];
type FeaturedProjectReferenceResponse = Omit<
  NonNullable<FeaturedProjectSummariesQueryResult>[number],
  "project"
> & {
  project: FeaturedProjectResponse | null;
};
type ImageResponse = {
  src: string | null;
  alt: string | null;
  caption: string | null;
};

function isCaseStudySectionType(
  value: string | null | undefined,
): value is CaseStudySectionType {
  return CASE_STUDY_SECTION_TYPES.some(({ value: sectionType }) => {
    return sectionType === value;
  });
}

function mapImage(image: ImageResponse | null | undefined): ImageAsset | null {
  if (!image || typeof image.src !== "string" || image.src.length === 0) {
    return null;
  }

  return {
    src: image.src,
    alt: image.alt ?? "",
    ...(image.caption ? { caption: image.caption } : {}),
  };
}

function mapPortableText(
  blocks: readonly PortableTextResponseBlock[] | null | undefined,
): PortableTextBlock[] {
  return (blocks ?? []).map((block) => ({
    _key: block._key,
    _type: "block",
    style: block.style ?? "normal",
    ...(block.listItem ? { listItem: block.listItem } : {}),
    ...(block.level !== null ? { level: block.level } : {}),
    markDefs: (block.markDefs ?? []).map((mark) => ({
      _key: mark._key,
      _type: mark._type,
      href: mark.href,
      ...(mark.openInNewTab !== null
        ? { openInNewTab: mark.openInNewTab }
        : {}),
    })),
    children: (block.children ?? []).map((child) => ({
      _key: child._key,
      _type: "span",
      text: child.text ?? "",
      marks: child.marks ?? [],
    })),
  }));
}

function mapProjectBlock(block: ProjectBlockResponse): CaseStudyBlock | null {
  switch (block._type) {
    case "richTextBlock":
      return {
        id: block._key,
        type: "portableText",
        value: mapPortableText(block.value),
      };
    case "imageBlock": {
      const image = mapImage(block.image);
      return image
        ? {
            id: block._key,
            type: "image",
            image,
            layout: block.layout === "fullWidth" ? "fullWidth" : "contained",
          }
        : null;
    }
    case "textImageBlock": {
      const image = mapImage(block.image);
      return image
        ? {
            id: block._key,
            type: "textImage",
            content: mapPortableText(block.content),
            image,
            imagePosition: block.imagePosition === "left" ? "left" : "right",
          }
        : null;
    }
    case "imageGalleryBlock": {
      const images = block.images.flatMap((image) => {
        const mappedImage = mapImage(image);
        return mappedImage ? [mappedImage] : [];
      });

      return images.length
        ? {
            id: block._key,
            type: "imageGallery",
            images,
            ...(block.caption ? { caption: block.caption } : {}),
          }
        : null;
    }
    case "metricsBlock":
      return {
        id: block._key,
        type: "metrics",
        metrics: block.metrics.map((metric) => ({
          id: metric._key,
          value: metric.value,
          label: metric.label,
          ...(metric.context ? { context: metric.context } : {}),
        })),
      };
    case "quoteBlock":
      return {
        id: block._key,
        type: "quote",
        quote: block.quote,
        attribution: block.attribution,
        role: block.role ?? null,
        company: block.company ?? null,
      };
    case "videoEmbedBlock":
      return {
        id: block._key,
        type: "videoEmbed",
        provider: block.provider === "YouTube" ? "youtube" : "vimeo",
        url: block.url,
        title: block.title,
        ...(block.caption ? { caption: block.caption } : {}),
      };
    case "prototypeEmbedBlock":
      return {
        id: block._key,
        type: "prototypeEmbed",
        provider: block.provider === "Figma" ? "figma" : "other",
        url: block.url,
        title: block.title,
        ...(block.caption ? { caption: block.caption } : {}),
      };
    default:
      return null;
  }
}

function mapCaseStudySection(
  section: ProjectSectionContentResponse | null | undefined,
  id: string,
  sectionType: CaseStudySectionType,
  fallbackHeading: string,
): CaseStudySection {
  if (!section) {
    return {
      id,
      sectionType,
      heading: fallbackHeading,
      visible: false,
      blocks: [],
    };
  }

  return {
    id,
    sectionType,
    heading: section.heading || fallbackHeading,
    ...(section.introduction ? { introduction: section.introduction } : {}),
    visible: section.visible !== false,
    blocks: (section.blocks ?? []).flatMap((block) => {
      const mappedBlock = mapProjectBlock(block);
      return mappedBlock ? [mappedBlock] : [];
    }),
  };
}

export function mapProjectSummary(
  project: ProjectSummariesQueryResult[number],
): ProjectSummary {
  return {
    id: project._id,
    slug: project.slug,
    title: project.title,
    shortDescription: project.shortDescription,
    coverImage: mapImage(project.coverImage),
    category: project.category,
    role: project.role,
    year: project.year,
  };
}

export function mapProject(project: FullProjectResponse): Project {
  const sections = project.caseStudy.sections?.map((section) => {
    const sectionType = isCaseStudySectionType(section.sectionType)
      ? section.sectionType
      : "custom";
    return mapCaseStudySection(
      section,
      section._key,
      sectionType,
      section.heading || "Additional content",
    );
  });
  const legacySections = [
    {
      id: "legacy-overview",
      sectionType: "overview",
      heading: "Overview",
      section: project.caseStudy.overview,
    },
    {
      id: "legacy-challenge",
      sectionType: "challenge",
      heading: "Challenge",
      section: project.caseStudy.challenge,
    },
    {
      id: "legacy-research",
      sectionType: "research",
      heading: "Research and discovery",
      section: project.caseStudy.researchAndDiscovery,
    },
    {
      id: "legacy-strategy",
      sectionType: "strategy",
      heading: "Strategy and ideation",
      section: project.caseStudy.strategyAndIdeation,
    },
    {
      id: "legacy-user-experience",
      sectionType: "userExperience",
      heading: "User experience and flows",
      section: project.caseStudy.userExperienceAndFlows,
    },
    {
      id: "legacy-wireframes",
      sectionType: "wireframes",
      heading: "Wireframes and iterations",
      section: project.caseStudy.wireframesAndIterations,
    },
    {
      id: "legacy-visual-design",
      sectionType: "visualDesign",
      heading: "Visual design",
      section: project.caseStudy.visualDesign,
    },
    {
      id: "legacy-solution",
      sectionType: "solution",
      heading: "Final solution",
      section: project.caseStudy.finalSolution,
    },
    {
      id: "legacy-impact",
      sectionType: "impact",
      heading: "Impact and outcomes",
      section: project.caseStudy.impactAndOutcomes,
    },
    {
      id: "legacy-reflection",
      sectionType: "reflection",
      heading: "Learnings and reflection",
      section: project.caseStudy.learningsAndReflection,
    },
  ] as const;
  const mappedLegacySections = legacySections.flatMap(
    ({ id, sectionType, heading, section }) =>
      section
        ? [mapCaseStudySection(section, id, sectionType, heading)]
        : [],
  );
  const caseStudy: ProjectCaseStudy =
    sections?.length ? sections : mappedLegacySections;

  return {
    id: project._id,
    slug: project.slug,
    title: project.title,
    shortDescription: project.shortDescription,
    coverImage: mapImage(project.coverImage),
    category: project.category,
    industry: project.industry,
    liveUrl: project.liveUrl,
    role: project.role,
    company: project.company,
    year: project.year,
    seo: project.seo
      ? {
          title: project.seo.title,
          description: project.seo.description,
        }
      : null,
    team: (project.team ?? []).map((member) => ({
      name: member.name,
      role: member.role,
    })),
    duration: project.duration,
    tools: project.tools ?? [],
    responsibilities: project.responsibilities ?? [],
    relatedProjects: (project.relatedProjects ?? []).map(mapProjectSummary),
    caseStudy,
  };
}

function formatExperienceDate(value: string): string {
  const [year, month] = value.split("-");
  const monthNumber = Number(month);

  if (!/^\d{4}$/.test(year) || monthNumber < 1 || monthNumber > 12) {
    return value;
  }

  const monthName = new Intl.DateTimeFormat("en", {
    month: "short",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(2020, monthNumber - 1, 1)));

  return `${monthName} ${year}`;
}

export function mapExperienceEntry(
  experience: NonNullable<ExperienceEntriesQueryResult>[number],
): ExperienceEntry {
  const responsibilities = experience.responsibilities ?? [];
  const summary =
    toPlainText(mapPortableText(experience.description)) ||
    responsibilities.join(" ");
  const endDate = experience.currentlyWorking
    ? "Present"
    : experience.endDate
      ? formatExperienceDate(experience.endDate)
      : "";

  return {
    id: experience._id,
    position: experience.position,
    company: experience.company,
    period: [formatExperienceDate(experience.startDate), endDate]
      .filter(Boolean)
      .join(" – "),
    summary,
    ...(responsibilities.length ? { responsibilities } : {}),
  };
}

export function mapSkillEntry(
  skill: NonNullable<SkillsQueryResult>[number],
): SkillEntry {
  return {
    id: skill._id,
    name: skill.name,
    category: skill.category,
    proficiency: skill.proficiency,
    description: skill.description,
    serviceVisual: mapImage(skill.serviceVisual),
    supportingContent: skill.supportingContent,
    relatedProjects: (skill.relatedProjects ?? []).map(mapProjectSummary),
  };
}

export function mapProfile(profile: ProfileResponse): Profile {
  return {
    id: profile._id,
    name: profile.name,
    professionalTitle: profile.professionalTitle,
    introduction: profile.introduction,
    biography: mapPortableText(profile.biography),
    profileImage: mapImage(profile.profileImage),
    cvUrl: profile.cvUrl,
    contact: {
      email: profile.contact.email,
      location: profile.contact.location,
      availability: profile.contact.availability,
    },
    tools: (profile.tools ?? []).map((tool) => ({
      id: tool._key,
      name: tool.name,
      category: tool.category,
    })),
    education: (profile.education ?? []).map((entry) => ({
      id: entry._key,
      institution: entry.institution,
      qualification: entry.qualification,
      fieldOfStudy: entry.fieldOfStudy,
      startYear: entry.startYear,
      endYear: entry.endYear,
      currentlyStudying: entry.currentlyStudying,
      description: entry.description,
      credentialUrl: entry.credentialUrl,
    })),
    certifications: (profile.certifications ?? []).map((entry) => ({
      id: entry._key,
      name: entry.name,
      issuingOrganization: entry.issuingOrganization,
      issueDate: entry.issueDate,
      expiryDate: entry.expiryDate,
      credentialId: entry.credentialId,
      credentialUrl: entry.credentialUrl,
    })),
    designApproach: (profile.designApproach ?? []).map((entry) => ({
      id: entry._key,
      title: entry.title,
      description: entry.description,
    })),
    workingPrinciples: (profile.workingPrinciples ?? []).map((entry) => ({
      id: entry._key,
      title: entry.title,
      description: entry.description,
    })),
  };
}

export function mapTestimonialEntry(
  testimonial: NonNullable<TestimonialsQueryResult>[number],
): TestimonialEntry {
  return {
    id: testimonial._id,
    person: testimonial.person,
    position: testimonial.position,
    company: testimonial.company,
    quote: testimonial.quote,
    image: mapImage(testimonial.image),
  };
}

export function mapPortfolioMetrics(
  projects: PortfolioMetricsQueryResult,
): PortfolioMetric[] {
  return projects.flatMap((project) => {
    const sectionMetrics = (project.metrics?.sections ?? []).flatMap((metric) =>
      metric ? [metric] : [],
    );
    const metrics = sectionMetrics.length
      ? sectionMetrics
      : (project.metrics?.legacy ?? []).flatMap((metric) =>
          metric ? [metric] : [],
        );

    return metrics.map((metric) => ({
      id: `${project._id}-${metric._key}`,
      value: metric.value,
      label: metric.label,
      context: metric.context ?? null,
      projectTitle: project.title,
    }));
  });
}

export function mapInsight(insight: InsightsQueryResult[number]): InsightEntry {
  return {
    id: insight._id,
    title: insight.title,
    excerpt: insight.excerpt,
    publishedAt: insight.publishedAt,
    href: insight.href,
    image: mapImage(insight.image),
  };
}

export function mapSiteSettings(
  settings: SiteSettingsQueryResult,
): SiteSettings | null {
  if (!settings) return null;

  return {
    id: settings._id,
    navigation: (settings.navigation ?? []).map((item) => ({
      id: item._key,
      label: item.label,
      href: item.href,
    })),
    partnerLogos: (settings.partnerLogos ?? []).flatMap((item) => {
      const image = mapImage(item.image);
      return image
        ? [{ id: item._key, name: item.name, image, href: item.href }]
        : [];
    }),
    faqs: (settings.faqs ?? []).map((item) => ({
      id: item._key,
      question: item.question,
      answer: item.answer,
      category: item.category ?? "Process",
    })),
    socialLinks: (settings.socialLinks ?? []).map((item) => ({
      id: item._key,
      platform: item.platform,
      url: item.url,
    })),
    seoDefaults: {
      title: settings.seoDefaults.title,
      description: settings.seoDefaults.description,
    },
    contactCtaTitle: settings.contactCtaTitle,
    contactCtaDescription: settings.contactCtaDescription,
    footerNote: settings.footerNote,
  };
}

export function mapFeaturedProjectSummaries(
  projects: readonly FeaturedProjectReferenceResponse[] | null,
): FeaturedProjectSummary[] {
  return (projects ?? []).map(({ _ref, project }) => ({
    referenceId: _ref,
    project: project ? mapProjectSummary(project) : null,
  }));
}
