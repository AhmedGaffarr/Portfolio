export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeMeta: Record<Locale, { dir: "ltr" | "rtl"; label: string; short: string }> = {
  en: { dir: "ltr", label: "English", short: "EN" },
  ar: { dir: "rtl", label: "العربية", short: "ع" },
};

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);
