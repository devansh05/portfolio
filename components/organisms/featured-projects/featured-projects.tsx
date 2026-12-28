import { useTranslations } from "next-intl";

import Heading from "@/components/atoms/heading/heading";
import InlineLink from "@/components/atoms/inline-link/inline-link";
// import ProjectItem from "@/components/molecules/project-item/project-item";

import { ROUTES } from "@/constants/routes";
// import { PROJECT_ICONS } from "@/constants/project-icons";
import { PROJECTS } from "@/data/projects";
// import type { Project } from "@/types/project";

import ProjectList from "@/components/organisms/project-list/project-list";

const featuredProjects = PROJECTS.filter((project) => project.featured);

// function getProjectUrl(project: Project) {
//   return project.liveUrl ?? project.githubUrl;
// }

export default function FeaturedProjects() {
  const t = useTranslations("Projects");

  return (
    <section className="flex flex-col gap-4">
      <Heading as="h2" variant="section">
        {t("title")}
      </Heading>

      {/* <ul className="flex flex-col gap-2">
        {featuredProjects.map((project) => {
          const href = getProjectUrl(project);

          if (!href) return null;

          return (
            <li key={project.id}>
              <ProjectItem
                name={t(`items.${project.id}.name`)}
                description={t(`items.${project.id}.description`)}
                href={href}
                icon={PROJECT_ICONS[project.id]}
              />
            </li>
          );
        })}
      </ul> */}

      <ProjectList projects={featuredProjects} />

      <div>
        <InlineLink href={ROUTES.PROJECTS}>{t("viewAll")} →</InlineLink>
      </div>
    </section>
  );
}
