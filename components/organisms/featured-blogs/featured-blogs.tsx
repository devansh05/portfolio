import { useTranslations } from "next-intl";

import Heading from "@/components/atoms/heading/heading";
import InlineLink from "@/components/atoms/inline-link/inline-link";
import BlogList from "@/components/organisms/blog-list/blog-list";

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

      <BlogList blogs={featuredBlogs} />

      <div>
        <InlineLink href={ROUTES.BLOGS}>{t("viewAll")} →</InlineLink>
      </div>
    </section>
  );
}
