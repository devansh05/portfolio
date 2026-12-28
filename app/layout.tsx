import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import "./globals.css";

import { schibstedGrotesk, sono, instrumentSerif } from "./fonts";

import Container from "@/components/layout/container/container";
import Header from "@/components/organisms/header/header";
import PageLoader from "@/components/organisms/page-loader/page-loader";
import SocialSidebar from "@/components/organisms/social-sidebar/social-sidebar";
import ThemeProvider from "@/components/providers/theme-provider/theme-provider";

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
          <PageLoader />
          <Container>
            <Header />
            {children}
            <SocialSidebar />
          </Container>
        </ThemeProvider>
      </body>
    </html>
  );
}
