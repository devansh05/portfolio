import { useTranslations } from "next-intl";

import ExperienceDetail from "@/components/molecules/experience-detail/experience-detail";

import type { Experience } from "@/types/experience";

type ExperienceDetailListProps = Readonly<{
  experiences: readonly Experience[];
}>;

export default function ExperienceDetailList({
  experiences,
}: ExperienceDetailListProps) {
  const t = useTranslations("Experience");

  return (
    <ul className="flex flex-col gap-[clamp(2.5rem,6vw,4rem)]">
      {experiences.map((experience) => {
        const sections = (experience.sections ?? []).map((section) => ({
          id: section,
          title: t(`sections.${section}`),
          points: t.raw(`details.${experience.id}.${section}`) as string[],
        }));

        return (
          <li key={experience.id}>
            <ExperienceDetail
              company={t(`items.${experience.id}.company`)}
              designation={t(`items.${experience.id}.designation`)}
              project={t(`items.${experience.id}.project`)}
              description={t(`items.${experience.id}.description`)}
              startDate={experience.startDate}
              endDate={experience.endDate}
              technologies={experience.technologies}
              sections={sections}
            />
          </li>
        );
      })}
    </ul>
  );
}
