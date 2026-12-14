import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  typegen: {
    path: "./lib/sanity/queries.ts",
    schema: "./sanity.schema.json",
    generates: "./sanity.types.ts",
  },
});
