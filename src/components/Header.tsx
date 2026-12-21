"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Globe } from "lucide-react";

import GlassCard, { GLASSMORPHISM_CLASS } from "@/src/components/ui/GlassCard";
import { handleAnchorClick, externalLinkProps, withLocaleHref } from "@/src/lib/smoothScroll";

type HeaderData = {
  logo: { primary: string; secondary: string };
  links: Array<{ label: string; href: string }>;
  languageSwitcher: { label: string };
  getInTouch: { label: string; href: string };
};

function withLocalePath(pathname: string, locale: string) {
  const segments = pathname.split("/");
  if (segments[1] === "en" || segments[1] === "ua") {
    segments[1] = locale;
  } else {
    segments.splice(1, 0, locale);
  }

  return segments.join("/") || `/${locale}`;
}

export default function Header() {
  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname();

  // TODO: HARDCODED_DATA - Find and replace real links/texts/images in src/messages/en.json
  const data = t.raw("HardcodedData.header") as HeaderData;

  const targetLocale = locale === "en" ? "ua" : "en";
  const localeHref = withLocalePath(pathname, targetLocale);
  const onHome = pathname === `/${locale}` || pathname === `/${locale}/`;

  return (
    <header className="section-shell relative z-50 -mb-[70px] pt-3">
      <GlassCard className="rounded-none border-x-0 border-t-0 border-b-slate-200/90 bg-white/80 px-4 py-3 shadow-none backdrop-blur-md md:px-6">
        <div className="flex flex-wrap items-center gap-4 md:flex-nowrap">
          <div className="mr-4 leading-tight">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold tracking-[0.18em] text-slate-900">
              {data.logo.primary}
            </p>
            <p className="text-[11px] tracking-[0.42em] text-slate-500">{data.logo.secondary}</p>
          </div>

          <nav className="hidden flex-1 items-center justify-center gap-6 lg:flex">
            {data.links.map((item) => {
              const href =
                item.href.startsWith("#") && !onHome
                  ? `/${locale}${item.href}`
                  : withLocaleHref(item.href, locale);
              return (
                <motion.a
                  key={item.label}
                  href={href}
                  onClick={href.startsWith("#") ? handleAnchorClick : undefined}
                  className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-600 transition-colors hover:text-slate-900"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 360, damping: 20 }}
                >
                  {item.label}
                </motion.a>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-3">
            <Link
              href={localeHref}
              className={`${GLASSMORPHISM_CLASS} inline-flex items-center gap-2 rounded-md border-amber-600/25 bg-slate-50 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-700 shadow-none`}
            >
              <Globe className="h-4 w-4" />
              {data.languageSwitcher.label}
              <ChevronDown className="h-3.5 w-3.5" />
            </Link>

            <motion.a
              href={withLocaleHref(data.getInTouch.href, locale)}
              {...externalLinkProps(data.getInTouch.href)}
              className="group inline-flex items-center gap-2 rounded-md border border-amber-600/45 bg-amber-500/15 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-amber-800"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 320, damping: 18 }}
            >
              {data.getInTouch.label}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.a>
          </div>
        </div>
      </GlassCard>
    </header>
  );
}
