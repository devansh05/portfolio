import { useTranslations } from "next-intl";

export default function Home() {
  const profile = useTranslations("Profile");
  const navigation = useTranslations("Navigation");

  return (
    <main className="p-10">
      <h1 className="font-sans text-xl font-medium">
        {profile("name")}{" "}
        <span className="font-serif text-2xl italic">{profile("alias")}</span>{" "}
        {profile("username")}
      </h1>

      <p className="font-sans">{profile("designation")}</p>

      <p className="font-mono uppercase">{navigation("writing")}</p>
    </main>
  );
}
