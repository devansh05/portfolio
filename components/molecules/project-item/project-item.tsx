import { ArrowUpRight, type LucideIcon } from "lucide-react";

import Icon from "@/components/atoms/icon/icon";

type ProjectItemProps = Readonly<{
  name: string;
  description: string;
  href: string;
  icon?: LucideIcon;
}>;

export default function ProjectItem({
  name,
  description,
  href,
  icon,
}: ProjectItemProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        group grid items-start gap-4
        py-1 text-sm leading-6
        focus-visible:outline-2 focus-visible:outline-offset-4
        ${
          icon
            ? "grid-cols-[auto_minmax(0,1fr)_auto]"
            : "grid-cols-[minmax(0,1fr)_auto]"
        }
      `}
    >
      {icon && (
        <Icon icon={icon} size="1.25rem" className="mt-0.5 text-foreground" />
      )}

      <span>
        <span className="font-semibold text-foreground">{name}</span>

        <span aria-hidden="true" className="mx-2 text-muted-foreground">
          /
        </span>

        <span
          className="
            text-muted-foreground
            transition-colors duration-200
            group-hover:text-foreground
          "
        >
          {description}
        </span>
      </span>

      <Icon
        icon={ArrowUpRight}
        className="
          mt-1 text-muted-foreground
          transition-transform duration-200
          motion-safe:group-hover:translate-x-0.5
          motion-safe:group-hover:-translate-y-0.5
        "
      />
    </a>
  );
}
