import { useTranslations } from "next-intl";

import Heading from "@/components/atoms/heading/heading";
import ProjectDetail from "@/components/molecules/project-detail/project-detail";

import type { Project } from "@/types/project";

type ProjectDetailListProps = Readonly<{
  title: string;
  projects: readonly Project[];
}>;

export default function ProjectDetailList({
  title,
  projects,
}: ProjectDetailListProps) {
  const t = useTranslations("Projects");

  if (!projects.length) return null;

  return (
    <section className="flex flex-col gap-5">
      <Heading as="h2" variant="section">
        {title}
      </Heading>

      <ul className="divide-y divide-border">
        {projects.map((project) => {
          if (!project.githubUrl) return null;

          return (
            <li key={project.id} className="py-6 first:pt-0 last:pb-0">
              <ProjectDetail
                name={t(`items.${project.id}.name`)}
                description={t(`items.${project.id}.detailedDescription`)}
                githubUrl={project.githubUrl}
                technologies={project.technologies}
              />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
