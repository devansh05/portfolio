import type { ReactNode } from "react";

type TextProps = Readonly<{
  children: ReactNode;
  variant?: "primary" | "muted";
}>;

export default function Text({ children, variant = "primary" }: TextProps) {
  const variants = {
    primary: "text-foreground",
    muted: "text-muted-foreground",
  };

  return <p className={`text-sm ${variants[variant]}`}>{children}</p>;
}
