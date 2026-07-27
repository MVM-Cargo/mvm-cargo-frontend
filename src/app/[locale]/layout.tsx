import { Manrope, Space_Grotesk } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { isValidLocale, locales } from "@/src/i18n";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "700"],
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = (await import(`@/src/messages/${locale}.json`)).default;

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div
        className={`${manrope.variable} ${spaceGrotesk.variable} relative min-h-screen overflow-x-hidden font-[family-name:var(--font-manrope)] text-slate-100`}
      >
        <div className="noise-layer pointer-events-none fixed inset-0 -z-20" />
        <div className="absolute inset-0 -z-30 bg-[#05070d]" />
        {children}
      </div>
    </NextIntlClientProvider>
  );
}