import { useFormatter } from "next-intl";

import { formatBlogDate } from "@/utils/format-date";

type BlogItemProps = Readonly<{
  title: string;
  description?: string;
  href: string;
  publishedAt: string;
}>;

export default function BlogItem({
  title,
  description,
  href,
  publishedAt,
}: BlogItemProps) {
  const format = useFormatter();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="
        group grid grid-cols-1 items-start gap-1
        sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-4
        py-1 text-sm leading-6
        focus-visible:outline-2 focus-visible:outline-offset-4
      "
    >
      <span className="flex flex-col gap-1">
        <span
          className="
            font-semibold text-foreground
            underline-offset-4 group-hover:underline
          "
        >
          {title}
        </span>

        {description && (
          <span className="text-muted-foreground">{description}</span>
        )}
      </span>

      <time
        dateTime={publishedAt}
        className="
          font-mono whitespace-nowrap uppercase
          text-muted-foreground
        "
      >
        {formatBlogDate(publishedAt, format)}
      </time>
    </a>
  );
}
