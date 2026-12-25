export const locales = ["en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const directions: Record<Locale, "ltr" | "rtl"> = {
  en: "ltr",
};
