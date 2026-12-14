import "server-only";

import { createClient } from "next-sanity";

function requiredEnvironmentVariable(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required Sanity environment variable: ${name}`);
  }
  return value;
}

export const sanityClient = createClient({
  projectId: requiredEnvironmentVariable("NEXT_PUBLIC_SANITY_PROJECT_ID"),
  dataset: requiredEnvironmentVariable("NEXT_PUBLIC_SANITY_DATASET"),
  apiVersion: requiredEnvironmentVariable("NEXT_PUBLIC_SANITY_API_VERSION"),
  useCdn: true,
  perspective: "published",
});
