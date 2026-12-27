import { useTranslations } from "next-intl";

import ProfileIdentity from "@/components/molecules/profile-identity/profile-identity";
import Navigation from "@/components/molecules/navigation/navigation";
import ThemeToggle from "@/components/molecules/theme-toggle/theme-toggle";

export default function Header() {
  const t = useTranslations("Theme");

  return (
    <header className="flex flex-col gap-4 pt-[clamp(2rem,8vw,5rem)]">
      <ProfileIdentity />

      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
        <Navigation />

        <ThemeToggle
          goDark={t("goDark")}
          goLight={t("goLight")}
          useSystem={t("useSystem")}
        />
      </div>
    </header>
  );
}
