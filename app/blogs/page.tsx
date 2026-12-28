import type { Metadata } from "next";
import { Fragment } from "react";
import { getTranslations } from "next-intl/server";

import Heading from "@/components/atoms/heading/heading";
import SectionDivider from "@/components/atoms/section-divider/section-divider";
import BlogList from "@/components/organisms/blog-list/blog-list";
import Text from "@/components/atoms/text/text";

import { BLOGS } from "@/data/blogs";
import { groupBlogsByYear } from "@/utils/group-blogs-by-year";

const blogGroups = groupBlogsByYear(BLOGS);

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Blogs");
  const profile = await getTranslations("Profile");

  return {
    title: `${t("title")} | ${profile("name")}`,
    description: t("intro"),
  };
}

export default async function BlogsPage() {
  const t = await getTranslations("Blogs");

  return (
    <main
      aria-label={t("title")}
      className="
        flex flex-col
        gap-[clamp(1.5rem,4vw,2rem)]
        pt-[clamp(2rem,5vw,2.5rem)]
        pb-[clamp(2rem,5vw,4rem)]
      "
    >
      <Text variant="muted">{t("intro")}</Text>
      <SectionDivider />
      {blogGroups.map(({ year, blogs }, index) => (
        <Fragment key={year}>
          {index > 0 && <SectionDivider />}

          <section className="flex flex-col gap-4">
            <Heading as="h2" variant="section">
              {year} · {blogs.length}
            </Heading>

            <BlogList blogs={blogs} showDescription />
          </section>
          <SectionDivider />
        </Fragment>
      ))}
    </main>
  );
}
