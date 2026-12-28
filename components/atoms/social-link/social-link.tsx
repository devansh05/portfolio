import { useTranslations } from "next-intl";

import ResumeLink from "@/components/atoms/resume-link/resume-link";

import { EXTERNAL_LINKS } from "@/constants/external-links";
import { SOCIAL_ICONS } from "@/constants/social-icons";

import type { SocialPlatform } from "@/types/social-link";

import styles from "./social-link.module.css";

type SocialLinkProps = {
  platform: SocialPlatform;
};

export default function SocialLink({ platform }: SocialLinkProps) {
  const t = useTranslations("SocialLinks");

  const Icon = SOCIAL_ICONS[platform];
  const href = EXTERNAL_LINKS[platform];
  const label = t(platform);

  const accessibleLabel = t.has(`accessibility.${platform}`)
    ? t(`accessibility.${platform}`)
    : label;

  const isExternal = href.startsWith("https://");

  const content = (
    <>
      <span className={styles.label} aria-hidden="true">
        <span>{label}</span>
      </span>

      <Icon aria-hidden="true" />
    </>
  );

  if (platform === "resume") {
    return (
      <ResumeLink label={accessibleLabel} className={styles.socialLink}>
        {content}
      </ResumeLink>
    );
  }

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      aria-label={accessibleLabel}
      className={styles.socialLink}
    >
      {content}
    </a>
  );
}
