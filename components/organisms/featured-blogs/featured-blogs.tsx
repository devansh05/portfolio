import { useTranslations } from "next-intl";

import Heading from "@/components/atoms/heading/heading";
import InlineLink from "@/components/atoms/inline-link/inline-link";
import BlogItem from "@/components/molecules/blog-item/blog-item";

import { ROUTES } from "@/constants/routes";
import { BLOGS } from "@/data/blogs";

const featuredBlogs = BLOGS.filter((blog) => blog.featured).slice(0, 5);

export default function FeaturedBlogs() {
  const t = useTranslations("Blogs");

  return (
    <section className="flex flex-col gap-4">
      <Heading as="h2" variant="section">
        {t("title")}
      </Heading>

      <ul className="flex flex-col gap-2">
        {featuredBlogs.map((blog) => (
          <li key={blog.id}>
            <BlogItem
              title={t(`items.${blog.id}.title`)}
              href={blog.url}
              publishedAt={blog.publishedAt}
            />
          </li>
        ))}
      </ul>

      <div>
        <InlineLink href={ROUTES.BLOGS}>
          {t("viewAll")} →
        </InlineLink>
      </div>
    </section>
  );
}