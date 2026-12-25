"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type NavLinkProps = Readonly<{
  href: string;
  children: ReactNode;
}>;

export default function NavLink({ href, children }: NavLinkProps) {
  const pathname = usePathname();

  const isActive =
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <Link
      href={href}
      aria-current={pathname === href ? "page" : undefined}
      className={`
        rounded-sm text-sm font-medium
        transition-colors duration-200 ease-out
        hover:text-foreground
        focus-visible:outline-2
        focus-visible:outline-offset-4
        motion-reduce:transition-none
        ${isActive ? "text-foreground" : "text-muted-foreground"}
      `}
    >
      {children}
    </Link>
  );
}
