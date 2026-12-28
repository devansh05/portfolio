import { useTranslations } from "next-intl";
import Avatar from "@/components/atoms/avatar/avatar";
import Heading from "@/components/atoms/heading/heading";
import Text from "@/components/atoms/text/text";

export default function ProfileIdentity() {
  const t = useTranslations("Profile");
  return (
    <div className="flex items-center gap-3">
      <Avatar src="/images/profile.webp" alt="Devansh Bataan" />

      <div>
        <Heading as="h1">{t("name")}</Heading>
        <Text variant="muted">{t("designation")}</Text>
      </div>
    </div>
  );
}
