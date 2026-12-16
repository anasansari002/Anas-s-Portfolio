import {
  projectSlugCacheTag,
  SANITY_CACHE_TAGS,
} from "./cache-tags.ts";

export type SanityRevalidationEvent = {
  documentType: string;
  slug?: string | null;
  previousSlug?: string | null;
};

export function getSanityRevalidationTags(
  event: SanityRevalidationEvent,
): string[] {
  const tags = new Set<string>();
  const add = (...values: string[]) => values.forEach((value) => tags.add(value));

  switch (event.documentType) {
    case "project":
      add(
        SANITY_CACHE_TAGS.projectListings,
        SANITY_CACHE_TAGS.featuredProjects,
      );
      if (event.previousSlug) add(projectSlugCacheTag(event.previousSlug));
      if (event.slug) add(projectSlugCacheTag(event.slug));
      break;
    case "profile":
      add(
        SANITY_CACHE_TAGS.profile,
        SANITY_CACHE_TAGS.experience,
        SANITY_CACHE_TAGS.skills,
        SANITY_CACHE_TAGS.testimonials,
      );
      break;
    case "experience":
      add(SANITY_CACHE_TAGS.experience);
      break;
    case "skill":
      add(SANITY_CACHE_TAGS.skills);
      break;
    case "testimonial":
      add(SANITY_CACHE_TAGS.testimonials);
      break;
    case "insight":
      add(SANITY_CACHE_TAGS.insights);
      break;
    case "siteSettings":
      add(
        SANITY_CACHE_TAGS.siteSettings,
        SANITY_CACHE_TAGS.featuredProjects,
      );
      break;
  }

  return [...tags];
}
