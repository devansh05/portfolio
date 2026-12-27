import { useTranslations } from "next-intl";

import Heading from "@/components/atoms/heading/heading";
import InlineLink from "@/components/atoms/inline-link/inline-link";
import ExperienceItem from "@/components/molecules/experience-item/experience-item";

import { ROUTES } from "@/constants/routes";
import { EXPERIENCES } from "@/data/experiences";

const featuredExperiences = EXPERIENCES.slice(0, 3);

export default function FeaturedExperience() {
  const t = useTranslations("Experience");

  return (
    <section className="flex flex-col gap-4">
      <Heading as="h2" variant="section">
        {t("title")}
      </Heading>

      <ul className="flex flex-col gap-[clamp(1.5rem,4vw,2rem)]">
        {featuredExperiences.map((experience) => (
          <li key={experience.id}>
            <ExperienceItem
              company={t(`items.${experience.id}.company`)}
              designation={t(`items.${experience.id}.designation`)}
              description={t(`items.${experience.id}.description`)}
              startDate={experience.startDate}
              endDate={experience.endDate}
            />
          </li>
        ))}
      </ul>

      <div>
        <InlineLink href={ROUTES.EXPERIENCE}>{t("viewAll")} →</InlineLink>
      </div>
    </section>
  );
}
