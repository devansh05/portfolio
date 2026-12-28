import { useTranslations } from "next-intl";

import BlogItem from "@/components/molecules/blog-item/blog-item";

import type { Blog } from "@/types/blog";

type BlogListProps = Readonly<{
  blogs: readonly Blog[];
  showDescription?: boolean;
}>;

export default function BlogList({
  blogs,
  showDescription = false,
}: BlogListProps) {
  const t = useTranslations("Blogs");

  return (
    <ul className="flex flex-col gap-2">
      {blogs.map((blog) => (
        <li key={blog.id}>
          <BlogItem
            title={t(`items.${blog.id}.title`)}
            description={
              showDescription ? t(`items.${blog.id}.description`) : undefined
            }
            href={blog.url}
            publishedAt={blog.publishedAt}
          />
        </li>
      ))}
    </ul>
  );
}
