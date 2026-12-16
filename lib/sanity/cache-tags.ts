const SANITY_TAG_PREFIX = "sanity";

export const SANITY_CACHE_TAGS = {
  projectListings: `${SANITY_TAG_PREFIX}:project-listings`,
  featuredProjects: `${SANITY_TAG_PREFIX}:featured-projects`,
  profile: `${SANITY_TAG_PREFIX}:profile`,
  experience: `${SANITY_TAG_PREFIX}:experience`,
  skills: `${SANITY_TAG_PREFIX}:skills`,
  testimonials: `${SANITY_TAG_PREFIX}:testimonials`,
  insights: `${SANITY_TAG_PREFIX}:insights`,
  siteSettings: `${SANITY_TAG_PREFIX}:site-settings`,
} as const;

export function projectSlugCacheTag(slug: string): string {
  return `${SANITY_TAG_PREFIX}:project:${encodeURIComponent(slug)}`;
}
