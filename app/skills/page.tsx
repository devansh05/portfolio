import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import Heading from "@/components/atoms/heading/heading";
import SectionDivider from "@/components/atoms/section-divider/section-divider";
import Text from "@/components/atoms/text/text";
import SkillList from "@/components/organisms/skill-list/skill-list";

import { SKILL_CATEGORIES } from "@/data/skills";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Skills");

  return {
    title: t("title"),
    description: t("intro"),
  };
}

export default async function SkillsPage() {
  const t = await getTranslations("Skills");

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

        <Text variant="muted">{t("description")}</Text>
      </section>

      <SectionDivider />

      <SkillList categories={SKILL_CATEGORIES} />
    </main>
  );
}
