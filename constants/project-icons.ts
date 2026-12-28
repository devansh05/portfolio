import {
  NotebookText,
  MessagesSquare,
  BookOpen,
  GitPullRequest,
  type LucideIcon,
} from "lucide-react";

import type { FeaturedProject } from "@/data/projects";

type ProjectId = FeaturedProject["id"];

export const PROJECT_ICONS = {
  notebookLlm: NotebookText,
  chatGpt: MessagesSquare,
  autoWiki: BookOpen,
  githubPrReviewBot: GitPullRequest,
} as const satisfies Record<ProjectId, LucideIcon>;
