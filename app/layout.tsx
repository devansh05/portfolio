import type { Metadata } from "next";
import "./globals.css";
import { schibstedGrotesk, sono, instrumentSerif } from "./fonts";
import Container from "@/components/layout/container/container";
import ProfileIdentity from "@/components/molecules/profile-identity/profile-identity";

export const metadata: Metadata = {
  title: "Devansh Bataan | AI Full Stack Engineer",
  description:
    "Professional portfolio of Devansh Bataan, an AI Full Stack Engineer with 9 years of experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${schibstedGrotesk.variable} ${sono.variable} ${instrumentSerif.variable}`}
    >
      <body>
        <header className="pt-[clamp(2rem,8vw,5rem)]">
          <ProfileIdentity />
        </header>
        <Container>{children}</Container>
      </body>
    </html>
  );
}
