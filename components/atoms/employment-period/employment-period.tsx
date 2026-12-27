import { useFormatter, useTranslations } from "next-intl";

import type { Experience } from "@/types/experience";
import { formatDate } from "@/utils/format-date";

type EmploymentPeriodProps = Pick<Experience, "startDate" | "endDate">;

export default function EmploymentPeriod({
  startDate,
  endDate,
}: EmploymentPeriodProps) {
  const format = useFormatter();
  const t = useTranslations("Experience");

  return (
    <span>
      <time dateTime={startDate}>{formatDate(startDate, format)}</time>
      {" – "}
      {endDate === null ? (
        t("present")
      ) : (
        <time dateTime={endDate}>{formatDate(endDate, format)}</time>
      )}
    </span>
  );
}
