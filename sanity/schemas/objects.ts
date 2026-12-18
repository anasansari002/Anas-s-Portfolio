import { defineField, defineType } from "sanity";

export const SOCIAL_PLATFORMS = [
  "LinkedIn",
  "Behance",
  "Dribbble",
  "GitHub",
  "Instagram",
  "X",
] as const;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

function validateControlledValue(
  value: unknown,
  options: readonly string[],
  label: string,
) {
  if (typeof value !== "string" || options.includes(value)) return true;
  return `Choose an approved ${label}.`;
}

function validateNonBlankString(value: unknown) {
  if (typeof value !== "string" || value.trim().length > 0) return true;
  return "This field cannot contain only whitespace.";
}

export const imageWithAlt = defineType({
  name: "imageWithAlt",
  title: "Image with alt text",
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({
      name: "altText",
      title: "Alt text",
      description: "Describe the image for people who cannot see it.",
      type: "string",
      validation: (Rule) =>
        Rule.required().min(1).custom(validateNonBlankString),
    }),
    defineField({
      name: "caption",
      title: "Caption",
      type: "string",
    }),
  ],
  validation: (Rule) => Rule.required().assetRequired(),
});

export const tool = defineType({
  name: "tool",
  title: "Tool",
  type: "object",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "category" },
  },
});

export const educationEntry = defineType({
  name: "educationEntry",
  title: "Education",
  type: "object",
  fields: [
    defineField({
      name: "institution",
      title: "Institution",
      type: "string",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "qualification",
      title: "Qualification / degree",
      type: "string",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "fieldOfStudy",
      title: "Field of study",
      type: "string",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "startYear",
      title: "Start year",
      type: "number",
      validation: (Rule) => Rule.required().integer().min(1900).max(2100),
    }),
    defineField({
      name: "currentlyStudying",
      title: "Currently studying",
      type: "boolean",
      initialValue: false,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "endYear",
      title: "End year",
      type: "number",
      hidden: ({ parent }) => parent?.currentlyStudying === true,
      validation: (Rule) => Rule.integer().min(1900).max(2100),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "credentialUrl",
      title: "Credential URL",
      type: "url",
      validation: (Rule) => Rule.uri({ scheme: ["https"] }),
    }),
  ],
  validation: (Rule) =>
    Rule.custom((value) => {
      if (!isRecord(value)) return true;

      const startYear =
        typeof value.startYear === "number" ? value.startYear : undefined;
      const endYear =
        typeof value.endYear === "number" ? value.endYear : undefined;
      const currentlyStudying = value.currentlyStudying === true;

      if (currentlyStudying && endYear !== undefined) {
        return "Remove the end year while currently studying.";
      }

      if (!currentlyStudying && endYear === undefined) {
        return "Add an end year or mark this entry as currently studying.";
      }

      if (
        startYear !== undefined &&
        endYear !== undefined &&
        endYear < startYear
      ) {
        return "The end year must be the same as or later than the start year.";
      }

      return true;
    }),
  preview: {
    select: { title: "qualification", subtitle: "institution" },
  },
});

export const certificationEntry = defineType({
  name: "certificationEntry",
  title: "Certification",
  type: "object",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "issuingOrganization",
      title: "Issuing organization",
      type: "string",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "issueDate",
      title: "Issue date",
      type: "date",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "expiryDate",
      title: "Expiry date",
      type: "date",
    }),
    defineField({
      name: "credentialId",
      title: "Credential ID",
      type: "string",
    }),
    defineField({
      name: "credentialUrl",
      title: "Credential URL",
      type: "url",
      validation: (Rule) => Rule.uri({ scheme: ["https"] }),
    }),
  ],
  validation: (Rule) =>
    Rule.custom((value) => {
      if (!isRecord(value)) return true;

      const issueDate =
        typeof value.issueDate === "string" ? value.issueDate : undefined;
      const expiryDate =
        typeof value.expiryDate === "string" ? value.expiryDate : undefined;
      if (
        issueDate &&
        expiryDate &&
        expiryDate < issueDate
      ) {
        return "The expiry date must be the same as or later than the issue date.";
      }

      return true;
    }),
  preview: {
    select: { title: "name", subtitle: "issuingOrganization" },
  },
});

export const designApproachItem = defineType({
  name: "designApproachItem",
  title: "Design approach",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: { select: { title: "title" } },
});

export const workingPrinciple = defineType({
  name: "workingPrinciple",
  title: "Working principle",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: { select: { title: "title" } },
});

export const socialLink = defineType({
  name: "socialLink",
  title: "Social link",
  type: "object",
  fields: [
    defineField({
      name: "platform",
      title: "Platform",
      type: "string",
      options: {
        list: SOCIAL_PLATFORMS.map((platform) => ({
          title: platform,
          value: platform,
        })),
      },
      validation: (Rule) =>
        Rule.required().custom((value) =>
          validateControlledValue(value, SOCIAL_PLATFORMS, "social platform"),
        ),
    }),
    defineField({
      name: "url",
      title: "URL",
      type: "url",
      validation: (Rule) => Rule.required().uri({ scheme: ["https"] }),
    }),
  ],
  preview: {
    select: { title: "platform", subtitle: "url" },
  },
});

export const faqItem = defineType({
  name: "faqItem",
  title: "FAQ item",
  type: "object",
  fields: [
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Process", value: "Process" },
          { title: "Technical", value: "Technical" },
          { title: "Business", value: "Business" },
        ],
        layout: "radio",
      },
      initialValue: "Process",
    }),
    defineField({
      name: "question",
      title: "Question",
      type: "string",
      validation: (Rule) => Rule.required().min(1).max(180),
    }),
    defineField({
      name: "answer",
      title: "Answer",
      type: "text",
      rows: 4,
      validation: (Rule) => Rule.required().min(1).max(1200),
    }),
  ],
  preview: { select: { title: "question" } },
});

export const partnerLogo = defineType({
  name: "partnerLogo",
  title: "Partner logo",
  type: "object",
  fields: [
    defineField({
      name: "name",
      title: "Organization name",
      type: "string",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "image",
      title: "Logo",
      type: "imageWithAlt",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "href",
      title: "Website URL",
      type: "url",
      validation: (Rule) => Rule.uri({ scheme: ["https"] }),
    }),
  ],
  preview: { select: { title: "name", media: "image" } },
});

export const navigationItem = defineType({
  name: "navigationItem",
  title: "Navigation item",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "href",
      title: "Path",
      description: "Use a path within the public website, such as /work.",
      type: "string",
      validation: (Rule) =>
        Rule.required().custom((value) => {
          if (
            typeof value === "string" &&
            value.startsWith("/") &&
            !value.startsWith("//")
          ) {
            return true;
          }
          return "Use an internal path beginning with a single slash.";
        }),
    }),
  ],
  preview: { select: { title: "label", subtitle: "href" } },
});

export const seoMetadata = defineType({
  name: "seoMetadata",
  title: "SEO metadata",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "SEO title",
      type: "string",
      validation: (Rule) => Rule.max(70),
    }),
    defineField({
      name: "description",
      title: "SEO description",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.max(200),
    }),
  ],
});

export const contactDetails = defineType({
  name: "contactDetails",
  title: "Contact details",
  type: "object",
  fields: [
    defineField({
      name: "email",
      title: "Email",
      type: "email",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
    }),
    defineField({
      name: "availability",
      title: "Availability",
      type: "string",
    }),
  ],
});

export const metric = defineType({
  name: "metric",
  title: "Metric",
  type: "object",
  fields: [
    defineField({
      name: "value",
      title: "Value",
      type: "string",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "context",
      title: "Context",
      type: "text",
      rows: 2,
    }),
  ],
  preview: {
    select: { title: "value", subtitle: "label" },
  },
});

