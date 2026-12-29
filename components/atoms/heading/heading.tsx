import type { ReactNode } from "react";

type HeadingProps = Readonly<{
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  variant?: "title" | "section" | "item";
}>;

const headingStyles = {
  title: "text-xl font-semibold tracking-tight",
  section:
    "font-mono text-[0.875rem] font-medium uppercase tracking-wider text-muted-foreground",
  item: "text-sm font-semibold leading-[1.5625rem] text-foreground",
} as const;

export default function Heading({
  children,
  as: Tag = "h2",
  variant = "title",
}: HeadingProps) {
  return <Tag className={headingStyles[variant]}>{children}</Tag>;
}
