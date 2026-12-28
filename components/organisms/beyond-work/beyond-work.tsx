import { useTranslations } from "next-intl";

import Heading from "@/components/atoms/heading/heading";
import Text from "@/components/atoms/text/text";

export default function BeyondWork() {
  const t = useTranslations("BeyondWork");

  return (
    <section className="flex flex-col gap-4">
      <Heading as="h2" variant="section">
        {t("title")}
      </Heading>

      <div className="flex flex-col gap-3">
        <Text>{t("firstParagraph")}</Text>
        <Text>{t("secondParagraph")}</Text>
        <Text>{t("thirdParagraph")}</Text>
      </div>
    </section>
  );
}
