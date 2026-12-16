import { defineArrayMember, defineField, defineType } from "sanity";

export const PROFILE_DOCUMENT_ID = "profile";
export const SITE_SETTINGS_DOCUMENT_ID = "siteSettings";
export const SCHEMA_VALIDATION_API_VERSION = "2026-12-12";

export const PROJECT_CATEGORIES = [
  "Product Design",
  "UX Design",
  "UI Design",
  "Web Design",
  "Design Systems",
] as const;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

function referenceId(value: unknown): string | null {
  if (!isRecord(value) || typeof value._ref !== "string") return null;
  return value._ref.replace(/^drafts\./, "");
}

function validateControlledValue(
  value: unknown,
  options: readonly string[],
  label: string,
) {
  if (typeof value !== "string" || options.includes(value)) return true;
  return `Choose an approved ${label}.`;
}

function validateUniqueStrings(value: unknown) {
  if (!Array.isArray(value)) return true;

  const strings = new Set<string>();
  for (const item of value) {
    if (typeof item !== "string") continue;
    if (strings.has(item)) return "Each item can only be added once.";
    strings.add(item);
  }
  return true;
}

function validateUniqueReferences(value: unknown) {
  if (!Array.isArray(value)) return true;

  const ids = new Set<string>();
  for (const reference of value) {
    const id = referenceId(reference);
    if (id && ids.has(id)) return "A referenced document can only be added once.";
    if (id) ids.add(id);
  }
  return true;
}

function validateRelatedProjectReferences(value: unknown, documentId?: string) {
  const uniqueValidation = validateUniqueReferences(value);
  if (uniqueValidation !== true) return uniqueValidation;
  if (!Array.isArray(value)) return true;

  const currentId = documentId?.replace(/^drafts\./, "");
  if (
    currentId &&
    value.some((reference) => referenceId(reference) === currentId)
  ) {
    return "A project cannot reference itself.";
  }

  return true;
}

function validateUniqueSocialPlatforms(value: unknown) {
  if (!Array.isArray(value)) return true;

  const platforms = new Set<string>();
  for (const socialLink of value) {
    if (!isRecord(socialLink) || typeof socialLink.platform !== "string") {
      continue;
    }
    if (platforms.has(socialLink.platform)) {
      return "Each social platform can only be added once.";
    }
    platforms.add(socialLink.platform);
  }
  return true;
}

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required().min(1).max(120),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
        isUnique: async (slug, context) => {
          const id = context.document?._id?.replace(/^drafts\./, "");
          if (!id) return true;

          const client = context.getClient({
            apiVersion: SCHEMA_VALIDATION_API_VERSION,
          });
          const exists = await client.fetch<boolean>(
            'defined(*[_type == "project" && slug.current == $slug && _id != $id && _id != "drafts." + $id][0]._id)',
            { slug, id },
          );
          return !exists;
        },
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "shortDescription",
      title: "Short description",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required().min(1).max(280),
    }),
    defineField({
      name: "coverImage",
      title: "Cover image",
      type: "imageWithAlt",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Project category",
      type: "string",
      options: {
        list: PROJECT_CATEGORIES.map((category) => ({
          title: category,
          value: category,
        })),
      },
      validation: (Rule) =>
        Rule.required().custom((value) =>
          validateControlledValue(value, PROJECT_CATEGORIES, "project category"),
        ),
    }),
    defineField({
      name: "industry",
      title: "Industry",
      type: "string",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "liveUrl",
      title: "Live project URL",
      type: "url",
      validation: (Rule) => Rule.uri({ scheme: ["https"] }),
    }),
    defineField({
      name: "role",
      title: "Role",
      type: "string",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "company",
      title: "Company",
      type: "string",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "year",
      title: "Year",
      type: "number",
      validation: (Rule) => Rule.required().integer().min(1900).max(2100),
    }),
    defineField({
      name: "team",
      title: "Team",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "name",
              title: "Name",
              type: "string",
            }),
            defineField({
              name: "role",
              title: "Role",
              type: "string",
              validation: (Rule) => Rule.required().min(1),
            }),
          ],
          preview: {
            select: { title: "name", subtitle: "role" },
          },
        }),
      ],
    }),
    defineField({
      name: "duration",
      title: "Duration",
      type: "string",
    }),
    defineField({
      name: "tools",
      title: "Tools",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (Rule) => Rule.custom(validateUniqueStrings),
    }),
    defineField({
      name: "responsibilities",
      title: "Responsibilities",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "relatedProjects",
      title: "Related projects",
      description: "Optional published projects to show at the end of this case study.",
      type: "array",
      of: [
        defineArrayMember({
          type: "reference",
          to: [{ type: "project" }],
          options: { disableNew: true },
        }),
      ],
      validation: (Rule) =>
        Rule.custom((value, context) =>
          validateRelatedProjectReferences(value, context.document?._id),
        ),
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seoMetadata",
    }),
    defineField({
      name: "caseStudy",
      title: "Case study",
      type: "caseStudy",
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "category", media: "coverImage" },
  },
});

export const profile = defineType({
  name: "profile",
  title: "Profile",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "professionalTitle",
      title: "Professional title",
      type: "string",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "introduction",
      title: "Introduction",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "biography",
      title: "Biography",
      type: "portableText",
    }),
    defineField({
      name: "profileImage",
      title: "Profile image",
      type: "imageWithAlt",
    }),
    defineField({
      name: "cv",
      title: "CV",
      type: "file",
      options: { accept: ".pdf,application/pdf" },
    }),
    defineField({
      name: "contact",
      title: "Contact information",
      type: "contactDetails",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "tools",
      title: "Tools",
      type: "array",
      of: [defineArrayMember({ type: "tool" })],
    }),
    defineField({
      name: "education",
      title: "Education",
      type: "array",
      of: [defineArrayMember({ type: "educationEntry" })],
    }),
    defineField({
      name: "certifications",
      title: "Certifications",
      type: "array",
      of: [defineArrayMember({ type: "certificationEntry" })],
    }),
    defineField({
      name: "designApproach",
      title: "Design approach",
      type: "array",
      of: [defineArrayMember({ type: "designApproachItem" })],
    }),
    defineField({
      name: "workingPrinciples",
      title: "Working principles",
      type: "array",
      of: [defineArrayMember({ type: "workingPrinciple" })],
    }),
    defineField({
      name: "experience",
      title: "Experience",
      type: "array",
      of: [
        defineArrayMember({
          type: "reference",
          to: [{ type: "experience" }],
          options: { disableNew: true },
        }),
      ],
      validation: (Rule) => Rule.custom(validateUniqueReferences),
    }),
    defineField({
      name: "skills",
      title: "Skills",
      type: "array",
      of: [
        defineArrayMember({
          type: "reference",
          to: [{ type: "skill" }],
          options: { disableNew: true },
        }),
      ],
      validation: (Rule) => Rule.custom(validateUniqueReferences),
    }),
    defineField({
      name: "testimonials",
      title: "Testimonials",
      type: "array",
      of: [
        defineArrayMember({
          type: "reference",
          to: [{ type: "testimonial" }],
          options: { disableNew: true },
        }),
      ],
      validation: (Rule) => Rule.custom(validateUniqueReferences),
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "professionalTitle", media: "profileImage" },
  },
});

export const experience = defineType({
  name: "experience",
  title: "Experience",
  type: "document",
  fields: [
    defineField({
      name: "company",
      title: "Company",
      type: "string",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "position",
      title: "Position",
      type: "string",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "startDate",
      title: "Start date",
      type: "date",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "endDate",
      title: "End date",
      type: "date",
      hidden: ({ parent }) => parent?.currentlyWorking === true,
    }),
    defineField({
      name: "currentlyWorking",
      title: "Currently working here",
      type: "boolean",
      initialValue: false,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "portableText",
    }),
    defineField({
      name: "responsibilities",
      title: "Responsibilities",
      description: "Optional list of responsibilities.",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
  ],
  validation: (Rule) =>
    Rule.custom((value) => {
      if (!isRecord(value)) return true;

      const startDate =
        typeof value.startDate === "string" ? value.startDate : undefined;
      const endDate =
        typeof value.endDate === "string" ? value.endDate : undefined;
      const currentlyWorking = value.currentlyWorking === true;

      if (currentlyWorking && endDate) {
        return "Remove the end date while currently working here.";
      }

      if (!currentlyWorking && !endDate) {
        return "Add an end date or mark this as a current position.";
      }

      if (
        startDate &&
        endDate &&
        endDate < startDate
      ) {
        return "The end date must be the same as or later than the start date.";
      }

      return true;
    }),
  preview: {
    select: { title: "position", subtitle: "company" },
  },
});

export const skill = defineType({
  name: "skill",
  title: "Skill",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Skill name",
      type: "string",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "proficiency",
      title: "Proficiency",
      type: "number",
      description: "Optional value from 1 to 5.",
      validation: (Rule) => Rule.integer().min(1).max(5),
    }),
    defineField({
      name: "description",
      title: "Supporting description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "serviceVisual",
      title: "Service visual",
      description: "Optional image used when this skill is featured as a service.",
      type: "imageWithAlt",
    }),
    defineField({
      name: "supportingContent",
      title: "Service details",
      description: "Optional longer explanation shown on the Services page.",
      type: "text",
      rows: 5,
    }),
    defineField({
      name: "relatedProjects",
      title: "Related projects",
      description: "Optional published projects connected to this capability.",
      type: "array",
      of: [
        defineArrayMember({
          type: "reference",
          to: [{ type: "project" }],
          options: { disableNew: true },
        }),
      ],
      validation: (Rule) => Rule.custom(validateUniqueReferences),
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "category" },
  },
});

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({
      name: "person",
      title: "Person",
      type: "string",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "position",
      title: "Position",
      type: "string",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "company",
      title: "Company",
      type: "string",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "quote",
      title: "Quote",
      type: "text",
      rows: 4,
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "imageWithAlt",
    }),
  ],
  preview: {
    select: { title: "person", subtitle: "company", media: "image" },
  },
});

export const insight = defineType({
  name: "insight",
  title: "Insight",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required().min(1).max(120),
    }),
    defineField({
      name: "excerpt",
      title: "Excerpt",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required().min(1).max(320),
    }),
    defineField({
      name: "coverImage",
      title: "Cover image",
      type: "imageWithAlt",
    }),
    defineField({
      name: "publishedAt",
      title: "Publication date",
      type: "date",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "href",
      title: "Article URL",
      type: "url",
      validation: (Rule) => Rule.required().uri({ scheme: ["https"] }),
    }),
    defineField({
      name: "featured",
      title: "Featured on the website",
      type: "boolean",
      initialValue: false,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "displayOrder",
      title: "Display order",
      description: "Lower numbers appear first among featured insights.",
      type: "number",
      initialValue: 0,
      validation: (Rule) => Rule.required().integer().min(0),
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "publishedAt", media: "coverImage" },
  },
});

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "featuredProjects",
      title: "Featured projects",
      description:
        "Choose exactly six unique, published projects. Their order controls the homepage.",
      type: "array",
      of: [
        defineArrayMember({
          type: "reference",
          to: [{ type: "project" }],
          options: { disableNew: true },
        }),
      ],
      validation: (Rule) =>
        Rule.required()
          .length(6)
          .custom(async (value, context) => {
            if (!Array.isArray(value) || value.length !== 6) return true;

            const ids: string[] = [];
            for (const reference of value) {
              const id = referenceId(reference);
              if (!id) return "Each item must reference a project.";
              if (ids.includes(id)) {
                return "Featured projects must be six unique projects.";
              }
              ids.push(id);
            }

            const client = context
              .getClient({ apiVersion: SCHEMA_VALIDATION_API_VERSION })
              .withConfig({ perspective: "published" });
            const publishedIds = await client.fetch<string[]>(
              '*[_type == "project" && _id in $ids]._id',
              { ids },
            );

            if (publishedIds.length !== ids.length) {
              return "Publish all six referenced projects before publishing these settings.";
            }

            return true;
          }),
    }),
    defineField({
      name: "navigation",
      title: "Navigation",
      type: "array",
      of: [defineArrayMember({ type: "navigationItem" })],
      validation: (Rule) => Rule.unique(),
    }),
    defineField({
      name: "partnerLogos",
      title: "Partner logos",
      description: "Only add organizations Anas has permission to represent.",
      type: "array",
      of: [defineArrayMember({ type: "partnerLogo" })],
    }),
    defineField({
      name: "faqs",
      title: "Services FAQs",
      description: "Questions appear in the order entered.",
      type: "array",
      of: [defineArrayMember({ type: "faqItem" })],
    }),
    defineField({
      name: "socialLinks",
      title: "Social links",
      type: "array",
      of: [defineArrayMember({ type: "socialLink" })],
      validation: (Rule) => Rule.custom(validateUniqueSocialPlatforms),
    }),
    defineField({
      name: "seoDefaults",
      title: "Default SEO",
      type: "seoMetadata",
      validation: (Rule) =>
        Rule.required().custom((value) => {
          if (!isRecord(value)) return true;
          const title =
            typeof value.title === "string" ? value.title.trim() : "";
          const description =
            typeof value.description === "string"
              ? value.description.trim()
              : "";
          return title && description
            ? true
            : "Add a default SEO title and description.";
        }),
    }),
    defineField({
      name: "contactCtaTitle",
      title: "Contact CTA title",
      type: "string",
    }),
    defineField({
      name: "contactCtaDescription",
      title: "Contact CTA description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "footerNote",
      title: "Footer note",
      type: "string",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Site Settings" }),
  },
});

