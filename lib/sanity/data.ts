import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { sanityClient } from "@/lib/sanity/client";
import { SANITY_CACHE_TAGS, projectSlugCacheTag } from "@/lib/sanity/cache-tags";
import {
  DEMO_EXPERIENCE_ENTRIES,
  DEMO_INSIGHTS,
  DEMO_PROFILE,
  DEMO_PROJECTS,
  DEMO_PROJECT_METRICS,
  DEMO_PROJECT_SUMMARIES,
  DEMO_SITE_SETTINGS,
  DEMO_SKILLS,
  DEMO_TESTIMONIALS,
} from "@/lib/sanity/demo-content";
import { isDemoContentEnabled } from "@/lib/sanity/demo-mode";
import { resolveFeaturedProjects } from "@/lib/sanity/featured-projects";
import {
  experienceEntriesQuery,
  featuredProjectSummariesQuery,
  insightsQuery,
  portfolioMetricsQuery,
  profileQuery,
  projectBySlugQuery,
  projectSummariesQuery,
  siteSettingsQuery,
  skillsQuery,
  testimonialsQuery,
} from "@/lib/sanity/queries";
import {
  mapExperienceEntry,
  mapFeaturedProjectSummaries,
  mapInsight,
  mapProfile,
  mapPortfolioMetrics,
  mapProject,
  mapProjectSummary,
  mapSiteSettings,
  mapSkillEntry,
  mapTestimonialEntry,
} from "@/lib/sanity/mappers";
import type {
  ExperienceEntry,
  InsightEntry,
  PortfolioMetric,
  Profile,
  Project,
  ProjectSummary,
  SiteSettings,
  SkillEntry,
  TestimonialEntry,
} from "@/types/portfolio";

function fromDemoContent<T>(
  demoValue: T,
  getPublishedValue: () => Promise<T>,
): Promise<T> {
  return isDemoContentEnabled()
    ? Promise.resolve(demoValue)
    : getPublishedValue();
}

export function getFeaturedProjectSummaries(): Promise<ProjectSummary[]> {
  return fromDemoContent(
    DEMO_PROJECT_SUMMARIES,
    getPublishedFeaturedProjectSummaries,
  );
}

async function getPublishedFeaturedProjectSummaries(): Promise<ProjectSummary[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(SANITY_CACHE_TAGS.featuredProjects, SANITY_CACHE_TAGS.siteSettings);

  const result = await sanityClient.fetch(featuredProjectSummariesQuery);
  const references = mapFeaturedProjectSummaries(result);
  const resolution = await resolveFeaturedProjects(
    references,
    getPublishedProjectSummaries,
  );

  if (!resolution.validation.valid && references.length > 0) {
    console.warn(
      "[sanity] Invalid featuredProjects configuration; showing all published projects.",
      {
        reasons: resolution.validation.reasons,
        referenceCount: references.length,
        referenceIds: resolution.validation.referenceIds,
        unresolvedReferenceIds:
          resolution.validation.unresolvedReferenceIds,
      },
    );
  }

  return resolution.projects;
}

export function getProjectSummaries(): Promise<ProjectSummary[]> {
  return fromDemoContent(DEMO_PROJECT_SUMMARIES, getPublishedProjectSummaries);
}

async function getPublishedProjectSummaries(): Promise<ProjectSummary[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(SANITY_CACHE_TAGS.projectListings);

  const result = await sanityClient.fetch(projectSummariesQuery);
  return result.map(mapProjectSummary);
}

export function getProjectBySlug(slug: string): Promise<Project | null> {
  const demoProject =
    DEMO_PROJECTS.find((project) => project.slug === slug) ?? null;
  return fromDemoContent(demoProject, () => getPublishedProjectBySlug(slug));
}

async function getPublishedProjectBySlug(
  slug: string,
): Promise<Project | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(SANITY_CACHE_TAGS.projectListings, projectSlugCacheTag(slug));

  const result = await sanityClient.fetch(projectBySlugQuery, { slug });
  return result ? mapProject(result) : null;
}

export function getPortfolioMetrics(): Promise<PortfolioMetric[]> {
  return fromDemoContent(DEMO_PROJECT_METRICS, getPublishedPortfolioMetrics);
}

async function getPublishedPortfolioMetrics(): Promise<PortfolioMetric[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(SANITY_CACHE_TAGS.projectListings);

  const result = await sanityClient.fetch(portfolioMetricsQuery);
  return mapPortfolioMetrics(result);
}

export function getInsights(): Promise<InsightEntry[]> {
  return fromDemoContent(DEMO_INSIGHTS, getPublishedInsights);
}

async function getPublishedInsights(): Promise<InsightEntry[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(SANITY_CACHE_TAGS.insights);

  const result = await sanityClient.fetch(insightsQuery);
  return result.map(mapInsight);
}

export function getProfile(): Promise<Profile | null> {
  return fromDemoContent(DEMO_PROFILE, getPublishedProfile);
}

async function getPublishedProfile(): Promise<Profile | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(SANITY_CACHE_TAGS.profile);

  const result = await sanityClient.fetch(profileQuery);
  return result ? mapProfile(result) : null;
}

export function getExperienceEntries(): Promise<ExperienceEntry[]> {
  return fromDemoContent(
    DEMO_EXPERIENCE_ENTRIES,
    getPublishedExperienceEntries,
  );
}

async function getPublishedExperienceEntries(): Promise<ExperienceEntry[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(SANITY_CACHE_TAGS.experience, SANITY_CACHE_TAGS.profile);

  const result = await sanityClient.fetch(experienceEntriesQuery);
  return (result ?? []).map(mapExperienceEntry);
}

export function getSkills(): Promise<SkillEntry[]> {
  return fromDemoContent(DEMO_SKILLS, getPublishedSkills);
}

async function getPublishedSkills(): Promise<SkillEntry[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(
    SANITY_CACHE_TAGS.skills,
    SANITY_CACHE_TAGS.profile,
    SANITY_CACHE_TAGS.projectListings,
  );

  const result = await sanityClient.fetch(skillsQuery);
  return (result ?? []).map(mapSkillEntry);
}

export function getTestimonials(): Promise<TestimonialEntry[]> {
  return fromDemoContent(DEMO_TESTIMONIALS, getPublishedTestimonials);
}

async function getPublishedTestimonials(): Promise<TestimonialEntry[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(SANITY_CACHE_TAGS.testimonials, SANITY_CACHE_TAGS.profile);

  const result = await sanityClient.fetch(testimonialsQuery);
  return (result ?? []).map(mapTestimonialEntry);
}

export function getSiteSettings(): Promise<SiteSettings | null> {
  return fromDemoContent(DEMO_SITE_SETTINGS, getPublishedSiteSettings);
}

async function getPublishedSiteSettings(): Promise<SiteSettings | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(SANITY_CACHE_TAGS.siteSettings);

  const result = await sanityClient.fetch(siteSettingsQuery);
  return mapSiteSettings(result);
}
