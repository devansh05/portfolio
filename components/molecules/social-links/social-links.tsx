import { useTranslations } from "next-intl";

import SocialLink from "@/components/atoms/social-link/social-link";

import { SOCIAL_LINKS } from "@/data/social-links";

import styles from "./social-links.module.css";

export default function SocialLinks() {
  const t = useTranslations("SocialLinks");

  return (
    <nav aria-label={t("title")}>
      <ul className={styles.socialLinks}>
        {SOCIAL_LINKS.map((platform) => (
          <li key={platform}>
            <SocialLink platform={platform} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
