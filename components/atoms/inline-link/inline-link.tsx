import type { ReactNode } from "react";
import Link from "next/link";

type InlineLinkProps = {
  href: string;
  children: ReactNode;
  external?: boolean;
};

export default function InlineLink({
  href,
  children,
  external = false,
}: InlineLinkProps) {
  const styles =
    "font-medium underline decoration-foreground/30 underline-offset-4 transition-colors duration-200 hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-4";

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={styles}
      >
        {children}
      </a>
    );
  }

  if (href.startsWith("mailto:")) {
    return (
      <a href={href} className={styles}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={styles}>
      {children}
    </Link>
  );
}
