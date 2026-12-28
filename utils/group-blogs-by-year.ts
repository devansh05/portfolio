import type { Blog } from "@/types/blog";

export function groupBlogsByYear(blogs: readonly Blog[]) {
  const groups = new Map<string, Blog[]>();

  const sortedBlogs = [...blogs].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );

  for (const blog of sortedBlogs) {
    const year = blog.publishedAt.slice(0, 4);

    if (!groups.has(year)) {
      groups.set(year, []);
    }

    groups.get(year)?.push(blog);
  }

  return Array.from(groups, ([year, blogs]) => ({
    year,
    blogs,
  }));
}
