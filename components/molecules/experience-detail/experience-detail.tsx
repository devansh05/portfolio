import EmploymentPeriod from "@/components/atoms/employment-period/employment-period";
import Heading from "@/components/atoms/heading/heading";
import HighlightedText from "@/components/atoms/highlighted-text/highlighted-text";
import TechnologyTag from "@/components/atoms/technology-tag/technology-tag";
import Text from "@/components/atoms/text/text";

import type { Experience, ExperienceSection } from "@/types/experience";

type ExperienceDetailSection = Readonly<{
  id: ExperienceSection;
  title: string;
  points: readonly string[];
}>;

type ExperienceDetailProps = Readonly<
  Pick<Experience, "startDate" | "endDate" | "technologies"> & {
    company: string;
    designation: string;
    project: string;
    description: string;
    sections: readonly ExperienceDetailSection[];
  }
>;

export default function ExperienceDetail({
  company,
  designation,
  project,
  description,
  startDate,
  endDate,
  technologies,
  sections,
}: ExperienceDetailProps) {
  return (
    <article className="flex flex-col gap-3">
      <header className="flex flex-col gap-1">
        <Heading as="h3" variant="item">
          {designation}
        </Heading>

        <div
          className="grid grid-cols-[minmax(0,1fr)_auto]
          items-start"
        >
          <Text>{company}</Text>

          <Text variant="muted">
            <EmploymentPeriod startDate={startDate} endDate={endDate} />
          </Text>
        </div>
      </header>

      <div className="flex flex-col gap-2">
        <Text>{project}</Text>

        {description && <Text variant="muted">{description}</Text>}
      </div>

      {sections.map((section) => (
        <section key={section.id} className="flex flex-col gap-2">
          <h4 className="text-sm font-medium leading-6 text-foreground">
            {section.title}
          </h4>

          <ul
            className="
              flex list-disc flex-col gap-2 pl-5
              text-sm leading-6 text-muted-foreground
            "
          >
            {section.points.map((point) => (
              <li key={point}>
                <HighlightedText>{point}</HighlightedText>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {technologies && technologies.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {technologies.map((technology) => (
            <li key={technology}>
              <TechnologyTag label={technology} />
            </li>
          ))}
        </ul>
      )}

      <hr className="my-1 border-gray-600" />
    </article>
  );
}
