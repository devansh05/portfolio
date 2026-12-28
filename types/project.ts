export type Project = {
  id: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  technologies: readonly string[];
};
