import { useTranslations } from "next-intl";
import Introduction from "@/components/organisms/introduction/introduction";

export default function Home() {
  const profile = useTranslations("Profile");
  const navigation = useTranslations("Navigation");

  return (
    <main className="pt-[clamp(2rem,5vw,2.5rem)]">
      <Introduction />
    </main>
  );
}
