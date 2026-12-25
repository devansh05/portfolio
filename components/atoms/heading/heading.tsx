import type { ReactNode } from "react";

type HeadingProps = Readonly<{
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}>;

export default function Heading({ children, as: Tag = "h2" }: HeadingProps) {
  return <Tag className="text-xl font-semibold tracking-tight">{children}</Tag>;
}
