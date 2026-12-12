"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

import { structure } from "@/sanity/structure";
import {
  PROFILE_DOCUMENT_ID,
  SITE_SETTINGS_DOCUMENT_ID,
} from "@/sanity/schemas/documents";
import { schemaTypes } from "@/sanity/schemas";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

if (!projectId || !dataset) {
  throw new Error(
    "Set NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET to configure Sanity Studio.",
  );
}

export default defineConfig({
  name: "portfolio",
  title: "Portfolio Studio",
  basePath: "/studio",
  projectId,
  dataset,
  plugins: [structureTool({ structure })],
  document: {
    singletons: [PROFILE_DOCUMENT_ID, SITE_SETTINGS_DOCUMENT_ID],
  },
  schema: {
    types: schemaTypes,
  },
});
