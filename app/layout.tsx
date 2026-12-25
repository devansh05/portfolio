import type { Metadata } from "next";
import "./globals.css";
import { schibstedGrotesk, sono, instrumentSerif } from "./fonts";
import Container from "@/components/layout/container/container";
import ProfileIdentity from "@/components/molecules/profile-identity/profile-identity";
import { getTranslations } from "next-intl/server";
import { defaultLocale, directions } from "@/i18n/config";
import Navigation from "@/components/molecules/navigation/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getTranslations("Profile");
  const metadata = await getTranslations("Metadata");

  const values = {
    name: profile("name"),
    designation: profile("designation"),
  };

  return {
    title: metadata("title", values),
    description: metadata("description", values),
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={defaultLocale}
      dir={directions[defaultLocale]}
      className={`${schibstedGrotesk.variable} ${sono.variable} ${instrumentSerif.variable}`}
    >
      <body>
        <header className="pt-[clamp(2rem,8vw,5rem)]">
          <ProfileIdentity />
          <Navigation />
        </header>
        <Container>{children}</Container>
      </body>
    </html>
  );
}
