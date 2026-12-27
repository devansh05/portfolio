import type { Project } from "@/types/project";

export const PROJECTS = [
  {
    id: "notebookLlm",
    githubUrl: "https://github.com/devansh05/notebook-llm-clone",
    featured: true,
  },
  {
    id: "chatGpt",
    githubUrl: "https://github.com/devansh05/chatgpt-clone",
    featured: true,
  },
  {
    id: "autoWiki",
    githubUrl: "https://github.com/devansh05/autowiki-for-git",
    featured: true,
  },
  {
    id: "githubPrReviewBot",
    githubUrl: "https://github.com/devansh05/github-pr-review-bot",
    featured: true,
  },
] as const satisfies readonly Project[];
