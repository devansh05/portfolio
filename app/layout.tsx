import type { Metadata } from "next";
import "./globals.css";

import { schibstedGrotesk, sono, instrumentSerif } from "./fonts";

import Container from "@/components/layout/container/container";
// import ProfileIdentity from "@/components/molecules/profile-identity/profile-identity";

// import Navigation from "@/components/molecules/navigation/navigation";

import Header from "@/components/organisms/header/header";
import ThemeProvider from "@/components/providers/theme-provider/theme-provider";

import { getTranslations } from "next-intl/server";
import { defaultLocale, directions } from "@/i18n/config";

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
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider>
          <Container>
            {/* <header className="pt-[clamp(2rem,8vw,5rem)]">
            <ProfileIdentity />
              <Navigation />
             </header> */}
            <Header />
            {children}
          </Container>
        </ThemeProvider>
      </body>
    </html>
  );
}
