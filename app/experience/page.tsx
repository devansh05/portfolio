import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import Heading from "@/components/atoms/heading/heading";
import InlineLink from "@/components/atoms/inline-link/inline-link";
import SectionDivider from "@/components/atoms/section-divider/section-divider";
import Text from "@/components/atoms/text/text";
import ExperienceDetailList from "@/components/organisms/experience-detail-list/experience-detail-list";

import { EXTERNAL_LINKS } from "@/constants/external-links";
import { ROUTES } from "@/constants/routes";
import { EXPERIENCES } from "@/data/experiences";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Experience");
  const profile = await getTranslations("Profile");

  return {
    title: `${t("title")} | ${profile("name")}`,
    description: t("intro"),
  };
}

export default async function ExperiencePage() {
  const t = await getTranslations("Experience");

  const featuredExperiences = EXPERIENCES.filter(
    (experience) => experience.featured,
  );

  const earlierExperiences = EXPERIENCES.filter(
    (experience) => !experience.featured,
  );

  return (
    <main
      className="
        flex flex-col gap-[clamp(1rem,2vw,1.25rem)]
        pt-[clamp(2rem,5vw,2.5rem)]
      "
    >
      <section className="flex flex-col gap-4">
        <Heading as="h2" variant="section">
          {t("title")}
        </Heading>

        <Text>{t("intro")}</Text>

        <Text variant="muted">{t("disclaimer")}</Text>
      </section>

      <SectionDivider />

      {featuredExperiences.length > 0 && (
        <section className="flex flex-col gap-6">
          <Heading as="h2" variant="section">
            {t("featured")}
          </Heading>

          <ExperienceDetailList experiences={featuredExperiences} />
        </section>
      )}

      {earlierExperiences.length > 0 && (
        <>
          <SectionDivider />

          <section className="flex flex-col gap-6">
            <Heading as="h2" variant="section">
              {t("earlier")}
            </Heading>

            <ExperienceDetailList experiences={earlierExperiences} />
          </section>
        </>
      )}

      <SectionDivider />

      <div
        className="
          flex flex-wrap items-center justify-between
          gap-4 text-sm leading-6
        "
      >
        <InlineLink href={ROUTES.SKILLS}>{t("viewSkills")} →</InlineLink>

        <InlineLink href={EXTERNAL_LINKS.resume} external>
          {t("viewResume")} ↗
        </InlineLink>
      </div>
    </main>
  );
}
