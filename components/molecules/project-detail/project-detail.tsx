import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";

import Heading from "@/components/atoms/heading/heading";
import Text from "@/components/atoms/text/text";
import Icon from "@/components/atoms/icon/icon";
import TechnologyTag from "@/components/atoms/technology-tag/technology-tag";

type ProjectDetailProps = Readonly<{
  name: string;
  description: string;
  githubUrl: string;
  technologies: readonly string[];
}>;

export default function ProjectDetail({
  name,
  description,
  githubUrl,
  technologies,
}: ProjectDetailProps) {
  const t = useTranslations("Projects");

  return (
    <article className="flex flex-col gap-3">
      <div
        className="
          grid grid-cols-[minmax(0,1fr)_auto]
          items-start gap-4
        "
      >
        <Heading as="h3" variant="item">
          {name}
        </Heading>

        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t("viewSource")} — ${name}`}
          className="
            group inline-flex items-center gap-1
            text-sm text-muted-foreground
            transition-colors duration-200
            hover:text-foreground
            focus-visible:outline-2
            focus-visible:outline-offset-4
          "
        >
          GitHub
          <Icon
            icon={ArrowUpRight}
            size="1rem"
            className="
              transition-transform duration-200
              motion-safe:group-hover:translate-x-0.5
              motion-safe:group-hover:-translate-y-0.5
            "
          />
        </a>
      </div>

      <Text variant="muted">{description}</Text>

      <ul className="flex flex-wrap gap-1.5">
        {technologies.map((technology) => (
          <li key={technology}>
            <TechnologyTag label={technology} />
          </li>
        ))}
      </ul>
    </article>
  );
}
