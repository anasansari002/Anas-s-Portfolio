import assert from "node:assert/strict";
import { test } from "node:test";

import { SANITY_CACHE_TAGS, projectSlugCacheTag } from "../lib/sanity/cache-tags.ts";
import {
  resolveFeaturedProjects,
  validateFeaturedProjects,
} from "../lib/sanity/featured-projects.ts";
import { getSanityRevalidationTags } from "../lib/sanity/revalidation.ts";
import type {
  FeaturedProjectSummary,
  ProjectSummary,
} from "../types/portfolio.ts";

function projectSummary(id: string): ProjectSummary {
  return {
    id,
    slug: `slug-${id}`,
    title: `Title ${id}`,
    shortDescription: `Description ${id}`,
    coverImage: null,
    category: null,
    role: null,
    year: null,
  };
}

function validFeaturedReferences(): FeaturedProjectSummary[] {
  return Array.from({ length: 6 }, (_, index) => {
    const id = `project-${index + 1}`;
    return { referenceId: id, project: projectSummary(id) };
  });
}

test("accepts six unique published featured projects in editorial order", () => {
  const references = validFeaturedReferences();
  const result = validateFeaturedProjects(references);

  assert.equal(result.valid, true);
  if (result.valid) {
    assert.deepEqual(
      result.projects.map(({ id }) => id),
      references.map(({ referenceId }) => referenceId),
    );
  }
});

test("falls back to all published projects when featured projects are missing", async () => {
  const projects = [projectSummary("published-project")];
  const result = await resolveFeaturedProjects([], async () => projects);

  assert.deepEqual(result.projects, projects);
  assert.equal(result.validation.valid, false);
});

test("preserves configured featured order without loading fallback projects", async () => {
  const references = validFeaturedReferences();
  let fallbackLoaded = false;
  const result = await resolveFeaturedProjects(references, async () => {
    fallbackLoaded = true;
    return [];
  });

  assert.equal(result.validation.valid, true);
  assert.equal(fallbackLoaded, false);
  assert.deepEqual(
    result.projects.map(({ id }) => id),
    references.map(({ referenceId }) => referenceId),
  );
});

test("rejects a featured list with fewer than six references", () => {
  const result = validateFeaturedProjects(validFeaturedReferences().slice(0, 5));

  assert.equal(result.valid, false);
  if (!result.valid) {
    assert.ok(result.reasons.includes("expected-exactly-six-references"));
  }
});

test("rejects duplicate featured references", () => {
  const references = validFeaturedReferences();
  references[1] = references[0];
  const result = validateFeaturedProjects(references);

  assert.equal(result.valid, false);
  if (!result.valid) {
    assert.ok(result.reasons.includes("duplicate-reference"));
  }
});

test("rejects a project that does not match its referenced document ID", () => {
  const references = validFeaturedReferences();
  references[2] = {
    ...references[2],
    project: projectSummary("different-project"),
  };
  const result = validateFeaturedProjects(references);

  assert.equal(result.valid, false);
  if (!result.valid) {
    assert.ok(result.reasons.includes("reference-project-mismatch"));
  }
});

test("rejects unresolved published references", () => {
  const references = validFeaturedReferences();
  references[3] = { ...references[3], project: null };
  const result = validateFeaturedProjects(references);

  assert.equal(result.valid, false);
  if (!result.valid) {
    assert.ok(
      result.reasons.includes("unresolved-or-unpublished-reference"),
    );
    assert.deepEqual(result.unresolvedReferenceIds, ["project-4"]);
  }
});

test("invalidates both old and new project slug caches on a slug update", () => {
  assert.deepEqual(
    getSanityRevalidationTags({
      documentType: "project",
      previousSlug: "old-slug",
      slug: "new-slug",
    }),
    [
      SANITY_CACHE_TAGS.projectListings,
      SANITY_CACHE_TAGS.featuredProjects,
      projectSlugCacheTag("old-slug"),
      projectSlugCacheTag("new-slug"),
    ],
  );
});

test("invalidates project listings, featured work, and the deleted slug", () => {
  assert.deepEqual(
    getSanityRevalidationTags({
      documentType: "project",
      previousSlug: "deleted-slug",
    }),
    [
      SANITY_CACHE_TAGS.projectListings,
      SANITY_CACHE_TAGS.featuredProjects,
      projectSlugCacheTag("deleted-slug"),
    ],
  );
});

test("invalidates all profile-dependent data when Profile changes", () => {
  assert.deepEqual(
    getSanityRevalidationTags({ documentType: "profile" }),
    [
      SANITY_CACHE_TAGS.profile,
      SANITY_CACHE_TAGS.experience,
      SANITY_CACHE_TAGS.skills,
      SANITY_CACHE_TAGS.testimonials,
    ],
  );
});

test("invalidates the corresponding cache for each related document", () => {
  assert.deepEqual(getSanityRevalidationTags({ documentType: "experience" }), [
    SANITY_CACHE_TAGS.experience,
  ]);
  assert.deepEqual(getSanityRevalidationTags({ documentType: "skill" }), [
    SANITY_CACHE_TAGS.skills,
  ]);
  assert.deepEqual(getSanityRevalidationTags({ documentType: "testimonial" }), [
    SANITY_CACHE_TAGS.testimonials,
  ]);
  assert.deepEqual(getSanityRevalidationTags({ documentType: "insight" }), [
    SANITY_CACHE_TAGS.insights,
  ]);
  assert.deepEqual(getSanityRevalidationTags({ documentType: "siteSettings" }), [
    SANITY_CACHE_TAGS.siteSettings,
    SANITY_CACHE_TAGS.featuredProjects,
  ]);
  assert.deepEqual(
    getSanityRevalidationTags({ documentType: "unhandled" }),
    [],
  );
});
