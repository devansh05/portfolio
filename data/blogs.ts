import type { Blog } from "@/types/blog";

export const BLOGS = [
  {
    id: "behaviouralDetectionSequenceModel",
    url: "https://www.linkedin.com/pulse/bdsm-behavioural-detection-sequence-model-devansh-bataan-qq11c/",
    publishedAt: "2026-09-01",
    featured: true,
  },
  {
    id: "aiWritesCodeEngineersBuildThings",
    url: "https://www.linkedin.com/pulse/ai-writes-code-engineers-build-things-devansh-bataan-a52gf/",
    publishedAt: "2026-08-19",
    featured: true,
  },
] as const satisfies readonly Blog[];
