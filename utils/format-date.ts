import type { useFormatter } from "next-intl";

import type { EmploymentDate } from "@/types/experience";

export function formatDate(
  date: EmploymentDate,
  format: ReturnType<typeof useFormatter>,
): string {
  return format.dateTime(new Date(`${date}-01T00:00:00Z`), {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
