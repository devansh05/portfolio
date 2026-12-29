import { useTranslations } from "next-intl";

import Text from "@/components/atoms/text/text";
import InlineLink from "@/components/atoms/inline-link/inline-link";

import { EXTERNAL_LINKS } from "@/constants/external-links";

export default function Introduction() {
  const t = useTranslations("Introduction");

  return (
    <div className="flex flex-col gap-4">
      <Text>{t("identity")}</Text>

      <Text>{t("engineering")}</Text>

      <Text>
        {t.rich("connect", {
          contact: (chunks) => (
            <InlineLink href={EXTERNAL_LINKS.email}>{chunks}</InlineLink>
          ),
          linkedin: (chunks) => (
            <InlineLink href={EXTERNAL_LINKS.linkedin} external>
              {chunks}
            </InlineLink>
          ),
          github: (chunks) => (
            <InlineLink href={EXTERNAL_LINKS.github} external>
              {chunks}
            </InlineLink>
          ),
        })}
      </Text>
    </div>
  );
}
