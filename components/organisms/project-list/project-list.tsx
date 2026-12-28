import { useTranslations } from "next-intl";

import ProjectItem from "@/components/molecules/project-item/project-item";

import { PROJECT_ICONS } from "@/constants/project-icons";
import type { PROJECTS } from "@/data/projects";
import type { Project } from "@/types/project";

type ProjectListProps = Readonly<{
  projects: readonly (typeof PROJECTS)[number][];
}>;

function getProjectUrl(project: Project) {
  return project.liveUrl ?? project.githubUrl;
}

export default function ProjectList({ projects }: ProjectListProps) {
  const t = useTranslations("Projects");

  return (
    <ul className="flex flex-col gap-2">
      {projects.map((project) => {
        const href = getProjectUrl(project);

        if (!href) return null;

        return (
          <li key={project.id}>
            <ProjectItem
              name={t(`items.${project.id}.name`)}
              description={t(`items.${project.id}.description`)}
              href={href}
              icon={project.featured ? PROJECT_ICONS[project.id] : undefined}
            />
          </li>
        );
      })}
    </ul>
  );
}
