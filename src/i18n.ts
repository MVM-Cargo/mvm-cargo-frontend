import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";

export const locales = ["en", "uk"] as const;
export type AppLocale = (typeof locales)[number];
export const defaultLocale: AppLocale = "en";

export function isValidLocale(locale: string): locale is AppLocale {
  return hasLocale(locales, locale);
}

export default getRequestConfig(async ({ requestLocale }) => {
  const requestedLocale = await requestLocale;
  const locale = requestedLocale && isValidLocale(requestedLocale) ? requestedLocale : defaultLocale;

  return {
    locale,
    messages: (await import(`./messages/${locale}.json`)).default,
  };
});