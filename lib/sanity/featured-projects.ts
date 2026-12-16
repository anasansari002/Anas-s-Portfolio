import type {
  FeaturedProjectSummary,
  ProjectSummary,
} from "@/types/portfolio";

export type FeaturedProjectsValidation =
  | { valid: true; projects: ProjectSummary[] }
  | {
      valid: false;
      reasons: string[];
      referenceIds: string[];
      unresolvedReferenceIds: string[];
    };

export type FeaturedProjectsResolution = {
  projects: ProjectSummary[];
  validation: FeaturedProjectsValidation;
};

export function validateFeaturedProjects(
  references: readonly FeaturedProjectSummary[],
): FeaturedProjectsValidation {
  const reasons = new Set<string>();
  const referenceIds = references.map(({ referenceId }) => referenceId);
  const unresolvedReferenceIds: string[] = [];
  const seenReferenceIds = new Set<string>();
  const seenProjectIds = new Set<string>();
  const projects: ProjectSummary[] = [];

  if (references.length !== 6) {
    reasons.add("expected-exactly-six-references");
  }

  for (const { referenceId, project } of references) {
    if (!referenceId) {
      reasons.add("missing-reference-id");
    } else if (seenReferenceIds.has(referenceId)) {
      reasons.add("duplicate-reference");
    }
    seenReferenceIds.add(referenceId);

    if (!project) {
      reasons.add("unresolved-or-unpublished-reference");
      unresolvedReferenceIds.push(referenceId);
      continue;
    }

    if (project.id !== referenceId) {
      reasons.add("reference-project-mismatch");
    }
    if (seenProjectIds.has(project.id)) {
      reasons.add("duplicate-project");
    }
    seenProjectIds.add(project.id);
    projects.push(project);
  }

  if (reasons.size > 0 || projects.length !== 6) {
    return {
      valid: false,
      reasons: [...reasons],
      referenceIds,
      unresolvedReferenceIds,
    };
  }

  return { valid: true, projects };
}

export async function resolveFeaturedProjects(
  references: readonly FeaturedProjectSummary[],
  getFallbackProjects: () => Promise<ProjectSummary[]>,
): Promise<FeaturedProjectsResolution> {
  const validation = validateFeaturedProjects(references);

  return {
    projects: validation.valid
      ? validation.projects
      : await getFallbackProjects(),
    validation,
  };
}
