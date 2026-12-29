import EmploymentPeriod from "@/components/atoms/employment-period/employment-period";
import Heading from "@/components/atoms/heading/heading";
import Text from "@/components/atoms/text/text";

import type { Experience } from "@/types/experience";

type ExperienceItemProps = Readonly<
  Pick<Experience, "startDate" | "endDate"> & {
    company: string;
    designation: string;
    description: string;
  }
>;

export default function ExperienceItem({
  company,
  designation,
  startDate,
  endDate,
  description,
}: ExperienceItemProps) {
  return (
    <article>
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
        <Heading as="h3" variant="item">
          {company}
        </Heading>

        <span
          aria-hidden="true"
          className="hidden text-muted-foreground sm:inline"
        >
          /
        </span>

        <Text>{designation}</Text>
      </div>

      <Text variant="muted">
        <EmploymentPeriod startDate={startDate} endDate={endDate} />
      </Text>

      {description && (
        <div className="mt-2">
          <Text>{description}</Text>
        </div>
      )}
    </article>
  );
}
