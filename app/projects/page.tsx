import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import ProjectDetailList from "@/components/organisms/project-detail-list/project-detail-list";
import SectionDivider from "@/components/atoms/section-divider/section-divider";

import { PROJECTS } from "@/data/projects";

const featuredProjects = PROJECTS.filter((project) => project.featured);

const otherProjects = PROJECTS.filter((project) => !project.featured);

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Projects");
  const profile = await getTranslations("Profile");

  return {
    title: `${t("title")} | ${profile("name")}`,
  };
}

export default async function ProjectsPage() {
  const t = await getTranslations("Projects");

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
      <ProjectDetailList title={t("featured")} projects={featuredProjects} />

      <SectionDivider />

      <ProjectDetailList title={t("more")} projects={otherProjects} />
    </main>
  );
}
