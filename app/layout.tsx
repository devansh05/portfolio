import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}