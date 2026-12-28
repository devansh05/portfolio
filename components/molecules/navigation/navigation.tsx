import { useTranslations } from "next-intl";

import NavLink from "@/components/atoms/nav-link/nav-link";
import { ROUTES } from "@/constants/routes";

const navigationItems = [
  { label: "home", href: ROUTES.HOME },
  { label: "projects", href: ROUTES.PROJECTS },
  { label: "experience", href: ROUTES.EXPERIENCE },
  { label: "skills", href: ROUTES.SKILLS },
  { label: "blogs", href: ROUTES.BLOGS },
] as const;

export default function Navigation() {
  const t = useTranslations("Navigation");

  return (
    <nav aria-label={t("label")}>
      <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
        {navigationItems.map(({ label, href }) => (
          <li key={href}>
            <NavLink href={href}>{t(label)}</NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
