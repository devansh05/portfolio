import {
  NotebookText,
  MessagesSquare,
  BookOpen,
  GitPullRequest,
  type LucideIcon,
} from "lucide-react";

import type { PROJECTS } from "@/data/projects";

type ProjectId = (typeof PROJECTS)[number]["id"];

export const PROJECT_ICONS = {
  notebookLlm: NotebookText,
  chatGpt: MessagesSquare,
  autoWiki: BookOpen,
  githubPrReviewBot: GitPullRequest,
} as const satisfies Record<ProjectId, LucideIcon>;
