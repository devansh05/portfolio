export type SkillCategoryId =
  | "aiAgenticEngineering"
  | "systemDesignArchitecture"
  | "aiAssistedEngineering"
  | "backendEngineering"
  | "frontendEngineering"
  | "databasesDataEngineering"
  | "cloudDevOps"
  | "securityAccessControl"
  | "testingQuality"
  | "technicalLeadership";

export type SkillCategory = Readonly<{
  id: SkillCategoryId;
  skills: readonly string[];
  defaultOpen: boolean;
}>;
