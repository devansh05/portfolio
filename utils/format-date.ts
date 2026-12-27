import type { useFormatter } from "next-intl";

import type { EmploymentDate } from "@/types/experience";

type Formatter = ReturnType<typeof useFormatter>;

export function formatEmploymentDate(
  date: EmploymentDate,
  format: Formatter,
): string {
  return format.dateTime(new Date(`${date}-01T00:00:00Z`), {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function formatBlogDate(date: string, format: Formatter): string {
  const publishedAt = new Date(`${date}T00:00:00Z`);

  const day = format.dateTime(publishedAt, {
    day: "2-digit",
    timeZone: "UTC",
  });

  const month = format.dateTime(publishedAt, {
    month: "short",
    timeZone: "UTC",
  });

  const year = format.dateTime(publishedAt, {
    year: "numeric",
    timeZone: "UTC",
  });

  return `${day}.${month}.${year}`;
}
