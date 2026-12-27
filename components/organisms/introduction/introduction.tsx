import { useTranslations } from "next-intl";

import Text from "@/components/atoms/text/text";

export default function Introduction() {
  const t = useTranslations("Introduction");

  return (
    <div className="flex flex-col gap-4">
      <Text>
        {t.rich("identity", {
          strong: (chunks) => (
            <strong className="font-semibold">{chunks}</strong>
          ),
        })}
      </Text>

      <Text>{t("experience")}</Text>

      <Text>{t("engineering")}</Text>
    </div>
  );
}
