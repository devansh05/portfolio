export type Blog = Readonly<{
  id: string;
  url: string;
  publishedAt: string;
  featured: boolean;
}>;