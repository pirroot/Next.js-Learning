import { notFound } from "next/navigation";

export const locales = ["fa", "en"] as const;

export type Locale = (typeof locales)[number];

export type RouteParams<T extends object = {}> = {
  params: Promise<{ lang: string } & T>;
};

function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

export async function getLocale(
  params: Promise<{ lang: string }>,
): Promise<Locale> {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  return lang;
}
