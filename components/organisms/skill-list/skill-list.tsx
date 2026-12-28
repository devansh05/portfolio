import SkillCategory from "@/components/molecules/skill-category/skill-category";

import type { SkillCategory as SkillCategoryType } from "@/types/skill";

type SkillListProps = Readonly<{
  categories: readonly SkillCategoryType[];
}>;

export default function SkillList({ categories }: SkillListProps) {
  return (
    <div className="divide-y divide-border">
      {categories.map((category) => (
        <div key={category.id} className="py-3 first:pt-0 last:pb-0">
          <SkillCategory category={category} />
        </div>
      ))}
    </div>
  );
}
