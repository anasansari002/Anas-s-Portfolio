import type { StructureResolver } from "sanity/structure";

import {
  PROFILE_DOCUMENT_ID,
  SITE_SETTINGS_DOCUMENT_ID,
} from "./schemas/documents";

export const structure: StructureResolver = (S) =>
  S.list()
    .id("__root__")
    .title("Portfolio content")
    .items(S.documentTypeListItems())
    .singletons([PROFILE_DOCUMENT_ID, SITE_SETTINGS_DOCUMENT_ID]);
