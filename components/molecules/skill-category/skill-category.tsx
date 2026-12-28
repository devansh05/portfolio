import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";

import Icon from "@/components/atoms/icon/icon";
import TechnologyTag from "@/components/atoms/technology-tag/technology-tag";
import Text from "@/components/atoms/text/text";

import type { SkillCategory as SkillCategoryType } from "@/types/skill";

type SkillCategoryProps = Readonly<{
  category: SkillCategoryType;
}>;

export default function SkillCategory({ category }: SkillCategoryProps) {
  const t = useTranslations("Skills.categories");

  const { id, skills, defaultOpen } = category;

  return (
    <details open={defaultOpen} className="group">
      <summary
        className="
          flex cursor-pointer list-none items-center justify-between gap-4
          py-2 text-sm font-medium leading-6
          transition-colors duration-200
          hover:text-muted-foreground
          focus-visible:outline-2 focus-visible:outline-offset-4
          [&::-webkit-details-marker]:hidden
        "
      >
        <span>{t(`${id}.title`)}</span>

        <Icon
          icon={ChevronDown}
          size="1rem"
          className="
            shrink-0 text-muted-foreground
            transition-transform duration-200
            group-open:rotate-180
            motion-reduce:transition-none
          "
        />
      </summary>

      <div className="flex flex-col gap-3 pt-1 pb-2">
        <Text variant="muted">{t(`${id}.description`)}</Text>

        <ul className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <li key={skill}>
              <TechnologyTag label={skill} />
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}
