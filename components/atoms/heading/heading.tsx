import type { ReactNode } from "react";

type HeadingProps = Readonly<{
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  variant?: "title" | "section";
}>;

const headingStyles = {
  title: "text-xl font-semibold tracking-tight",
  section: "text-base font-semibold tracking-tight",
} as const;

export default function Heading({
  children,
  as: Tag = "h2",
  variant = "title",
}: HeadingProps) {
  return <Tag className={headingStyles[variant]}>{children}</Tag>;
}