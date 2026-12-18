import assert from "node:assert/strict";
import { test } from "node:test";

import {
  DEMO_EXPERIENCE_ENTRIES,
  DEMO_PROJECTS,
  DEMO_SITE_SETTINGS,
  DEMO_SKILLS,
  DEMO_TESTIMONIALS,
} from "../lib/sanity/demo-content.ts";
import { isDemoContentEnabled } from "../lib/sanity/demo-mode.ts";
import { CASE_STUDY_SECTION_TYPES } from "../types/portfolio.ts";

test("demo content needs explicit opt-in and a second production opt-in", () => {
  assert.equal(
    isDemoContentEnabled({
      nodeEnv: "development",
      demoMode: "false",
      productionMode: "false",
    }),
    false,
  );
  assert.equal(
    isDemoContentEnabled({
      nodeEnv: "development",
      demoMode: "true",
      productionMode: "false",
    }),
    true,
  );
  assert.equal(
    isDemoContentEnabled({
      nodeEnv: "production",
      demoMode: "true",
      productionMode: "false",
    }),
    false,
  );
  assert.equal(
    isDemoContentEnabled({
      nodeEnv: "production",
      demoMode: "true",
      productionMode: "true",
    }),
    true,
  );
});

test("demo fixtures cover all six projects and supported case-study blocks", () => {
  assert.equal(DEMO_PROJECTS.length, 6);
  assert.equal(
    new Set(DEMO_PROJECTS.map(({ slug }) => slug)).size,
    DEMO_PROJECTS.length,
  );
  const sectionCounts = new Set<number>();
  assert.ok(DEMO_PROJECTS.every(({ title, caseStudy }) => {
    assert.match(title, /^Demo Project \d{2} - /);
    sectionCounts.add(caseStudy.length);
    return caseStudy.every((section) => section.visible);
  }));
  assert.ok(sectionCounts.size > 1);
  assert.ok(
    DEMO_PROJECTS.every(({ caseStudy }) =>
      caseStudy.every(({ sectionType }) =>
        CASE_STUDY_SECTION_TYPES.some(({ value }) => value === sectionType),
      ),
    ),
  );
  assert.deepEqual(
    new Set(
      DEMO_PROJECTS.flatMap((project) =>
        project.caseStudy.flatMap(({ blocks }) =>
          blocks.map(({ type }) => type)),
      ),
    ),
    new Set([
      "portableText",
      "image",
      "textImage",
      "imageGallery",
      "metrics",
      "videoEmbed",
      "prototypeEmbed",
    ]),
  );

  assert.equal(DEMO_EXPERIENCE_ENTRIES.length, 1);
  assert.equal(DEMO_SKILLS.length, 3);
  assert.equal(DEMO_TESTIMONIALS.length, 0);
  assert.match(DEMO_SITE_SETTINGS.footerNote ?? "", /DEMO CONTENT/);
});
