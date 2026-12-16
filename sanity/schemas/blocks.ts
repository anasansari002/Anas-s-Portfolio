import { defineArrayMember, defineField, defineType } from "sanity";

export const VIDEO_PROVIDERS = ["YouTube", "Vimeo"] as const;
export const PROTOTYPE_PROVIDERS = ["Figma", "Other"] as const;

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

function isHttpsUrlForHosts(value: string, hosts: string[]): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && hosts.includes(url.hostname.toLowerCase());
  } catch {
    return false;
  }
}

function validateProviderUrl(
  value: unknown,
  providers: readonly string[],
  allowedHosts: (provider: string) => string[] | null,
  allowOtherHttps = false,
) {
  if (!isRecord(value)) return true;

  const { provider, url } = value;
  if (typeof provider !== "string" || typeof url !== "string") return true;
  if (!providers.includes(provider)) return "Choose an approved provider.";

  const hosts = allowedHosts(provider);
  if (hosts) {
    return (
      isHttpsUrlForHosts(url, hosts) ||
      `Use a valid HTTPS URL for ${provider}.`
    );
  }

  if (allowOtherHttps && provider === "Other") {
    return (
      /^https:\/\/[^/]+/i.test(url) ||
      "Use a secure HTTPS URL for this prototype."
    );
  }

  return "The selected provider is not supported.";
}

export const portableText = defineType({
  name: "portableText",
  title: "Rich text",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [
        { title: "Paragraph", value: "normal" },
        { title: "Heading 3", value: "h3" },
        { title: "Heading 4", value: "h4" },
        { title: "Quote", value: "blockquote" },
      ],
      lists: [
        { title: "Bullet", value: "bullet" },
        { title: "Numbered", value: "number" },
      ],
      marks: {
        decorators: [
          { title: "Bold", value: "strong" },
          { title: "Italic", value: "em" },
        ],
        annotations: [
          defineType({
            name: "linkAnnotation",
            title: "Link",
            type: "object",
            fields: [
              defineField({
                name: "href",
                title: "URL",
                type: "url",
                validation: (Rule) =>
                  Rule.required().uri({
                    scheme: ["https", "mailto", "tel"],
                  }),
              }),
              defineField({
                name: "openInNewTab",
                title: "Open in a new tab",
                type: "boolean",
                initialValue: false,
              }),
            ],
          }),
        ],
      },
    }),
  ],
});

export const richTextBlock = defineType({
  name: "richTextBlock",
  title: "Rich text",
  type: "object",
  fields: [
    defineField({
      name: "content",
      title: "Content",
      type: "portableText",
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: {
    prepare: () => ({ title: "Rich text" }),
  },
});

export const imageBlock = defineType({
  name: "imageBlock",
  title: "Image",
  type: "object",
  fields: [
    defineField({
      name: "image",
      title: "Image",
      type: "imageWithAlt",
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: { media: "image", title: "image.altText" },
    prepare: ({ media, title }) => ({
      media,
      title: title || "Image",
    }),
  },
});

export const imageGalleryBlock = defineType({
  name: "imageGalleryBlock",
  title: "Image gallery",
  type: "object",
  fields: [
    defineField({
      name: "images",
      title: "Images",
      type: "array",
      of: [defineArrayMember({ type: "imageWithAlt" })],
      validation: (Rule) => Rule.required().min(2),
    }),
    defineField({
      name: "caption",
      title: "Caption",
      type: "string",
    }),
  ],
});

export const metricsBlock = defineType({
  name: "metricsBlock",
  title: "Metrics",
  type: "object",
  fields: [
    defineField({
      name: "metrics",
      title: "Metrics",
      type: "array",
      of: [defineArrayMember({ type: "metric" })],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
});

export const quoteBlock = defineType({
  name: "quoteBlock",
  title: "Attributed quote",
  type: "object",
  fields: [
    defineField({
      name: "quote",
      title: "Quote",
      type: "text",
      rows: 4,
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "attribution",
      title: "Attribution",
      type: "string",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "role",
      title: "Role",
      type: "string",
    }),
    defineField({
      name: "company",
      title: "Company",
      type: "string",
    }),
  ],
  preview: {
    select: { title: "attribution", subtitle: "quote" },
  },
});

export const videoEmbedBlock = defineType({
  name: "videoEmbedBlock",
  title: "Video embed",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Accessible title",
      description: "A concise title for assistive technology and embedded media.",
      type: "string",
      validation: (Rule) =>
        Rule.required().min(1).custom(validateNonBlankString),
    }),
    defineField({
      name: "provider",
      title: "Provider",
      type: "string",
      options: {
        list: VIDEO_PROVIDERS.map((provider) => ({
          title: provider,
          value: provider,
        })),
      },
      validation: (Rule) =>
        Rule.required().custom((value) =>
          validateControlledValue(value, VIDEO_PROVIDERS, "video provider"),
        ),
    }),
    defineField({
      name: "url",
      title: "Video URL",
      type: "url",
      validation: (Rule) => Rule.required().uri({ scheme: ["https"] }),
    }),
    defineField({
      name: "caption",
      title: "Caption",
      type: "text",
      rows: 2,
    }),
  ],
  validation: (Rule) =>
    Rule.custom((value) =>
      validateProviderUrl(
        value,
        VIDEO_PROVIDERS,
        (provider) => {
          if (provider === "YouTube") {
            return [
              "youtube.com",
              "www.youtube.com",
              "m.youtube.com",
              "youtu.be",
              "www.youtu.be",
              "youtube-nocookie.com",
              "www.youtube-nocookie.com",
            ];
          }
          if (provider === "Vimeo") {
            return ["vimeo.com", "www.vimeo.com", "player.vimeo.com"];
          }
          return null;
        },
      ),
    ),
});

export const prototypeEmbedBlock = defineType({
  name: "prototypeEmbedBlock",
  title: "Prototype embed",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Accessible title",
      description: "A concise title for assistive technology and embedded media.",
      type: "string",
      validation: (Rule) =>
        Rule.required().min(1).custom(validateNonBlankString),
    }),
    defineField({
      name: "provider",
      title: "Provider",
      type: "string",
      options: {
        list: PROTOTYPE_PROVIDERS.map((provider) => ({
          title: provider,
          value: provider,
        })),
      },
      validation: (Rule) =>
        Rule.required().custom((value) =>
          validateControlledValue(
            value,
            PROTOTYPE_PROVIDERS,
            "prototype provider",
          ),
        ),
    }),
    defineField({
      name: "url",
      title: "Prototype URL",
      type: "url",
      validation: (Rule) => Rule.required().uri({ scheme: ["https"] }),
    }),
    defineField({
      name: "caption",
      title: "Caption",
      type: "text",
      rows: 2,
    }),
  ],
  validation: (Rule) =>
    Rule.custom((value) =>
      validateProviderUrl(
        value,
        PROTOTYPE_PROVIDERS,
        (provider) => {
          if (provider === "Figma") {
            return ["figma.com", "www.figma.com", "embed.figma.com"];
          }
          return null;
        },
        true,
      ),
    ),
});

export const caseStudyContentBlockTypes = [
  richTextBlock,
  imageBlock,
  imageGalleryBlock,
  metricsBlock,
  quoteBlock,
  videoEmbedBlock,
  prototypeEmbedBlock,
] as const;

export const caseStudySection = defineType({
  name: "caseStudySection",
  title: "Case study section",
  type: "object",
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "introduction",
      title: "Introduction",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "visible",
      title: "Visible on the case study",
      type: "boolean",
      initialValue: true,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "blocks",
      title: "Content",
      type: "array",
      of: caseStudyContentBlockTypes.map((block) =>
        defineArrayMember({ type: block.name }),
      ),
      initialValue: [],
    }),
  ],
  preview: {
    select: { title: "heading", subtitle: "visible" },
    prepare: ({ title, subtitle }) => ({
      title: title || "Case study section",
      subtitle: subtitle === false ? "Hidden" : "Visible",
    }),
  },
});

export const caseStudy = defineType({
  name: "caseStudy",
  title: "Case study",
  type: "object",
  fields: [
    defineField({
      name: "overview",
      title: "Overview",
      type: "caseStudySection",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "challenge",
      title: "Challenge",
      type: "caseStudySection",
    }),
    defineField({
      name: "researchAndDiscovery",
      title: "Research and discovery",
      type: "caseStudySection",
    }),
    defineField({
      name: "strategyAndIdeation",
      title: "Strategy and ideation",
      type: "caseStudySection",
    }),
    defineField({
      name: "userExperienceAndFlows",
      title: "User experience and flows",
      type: "caseStudySection",
    }),
    defineField({
      name: "wireframesAndIterations",
      title: "Wireframes and iterations",
      type: "caseStudySection",
    }),
    defineField({
      name: "visualDesign",
      title: "Visual design",
      type: "caseStudySection",
    }),
    defineField({
      name: "finalSolution",
      title: "Final solution",
      type: "caseStudySection",
    }),
    defineField({
      name: "impactAndOutcomes",
      title: "Impact and outcomes",
      type: "caseStudySection",
    }),
    defineField({
      name: "learningsAndReflection",
      title: "Learnings and reflection",
      type: "caseStudySection",
    }),
  ],
});

