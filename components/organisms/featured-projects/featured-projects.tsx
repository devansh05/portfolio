import { useTranslations } from "next-intl";

import Heading from "@/components/atoms/heading/heading";
import InlineLink from "@/components/atoms/inline-link/inline-link";
import ProjectItem from "@/components/molecules/project-item/project-item";

import { ROUTES } from "@/constants/routes";
import { PROJECTS } from "@/data/projects";
import type { Project } from "@/types/project";

const featuredProjects: readonly Project[] = PROJECTS.filter(
  (project) => project.featured,
);

export default function FeaturedProjects() {
  const t = useTranslations("Projects");

  return (
    <section className="flex flex-col gap-4">
      <Heading as="h2" variant="section">
        {t("title")}
      </Heading>

      <ul className="flex flex-col gap-2">
        {featuredProjects.map((project) => {
          const href = project.liveUrl ?? project.githubUrl;

          if (!href) return null;

          return (
            <li key={project.id}>
              <ProjectItem
                name={t(`items.${project.id}.name`)}
                description={t(`items.${project.id}.description`)}
                href={href}
              />
            </li>
          );
        })}
      </ul>

      <div>
        <InlineLink href={ROUTES.PROJECTS}>{t("viewAll")} →</InlineLink>
      </div>
    </section>
  );
}
