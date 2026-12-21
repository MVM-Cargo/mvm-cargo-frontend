"use client";

import { motion } from "framer-motion";
import {
  Anchor,
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Globe2,
  TrainFront,
  Users2,
} from "lucide-react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

import Footer from "@/src/components/Footer";
import Header from "@/src/components/Header";
import GlassCard from "@/src/components/ui/GlassCard";
import { withLocaleHref } from "@/src/lib/smoothScroll";

type AboutSection = {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

type AboutPageData = {
  page: {
    eyebrow: string;
    title: string;
    intro: string[];
    backHome: string;
    contentsTitle: string;
    ctaLabel: string;
    ctaHref: string;
    ctaClosing: string;
  };
  highlights: Array<{ icon: string; value: string; label: string }>;
  sections: AboutSection[];
};

const highlightIcons = {
  anchor: Anchor,
  building: Building2,
  globe: Globe2,
  train: TrainFront,
  users: Users2,
} as const;

export default function AboutView() {
  const t = useTranslations();
  const locale = useLocale();

  const data = t.raw("HardcodedData.about") as AboutPageData;

  return (
    <main className="pb-10">
      <Header />

      <section className="section-shell relative pt-24 md:pt-28">
        <div className="pointer-events-none absolute inset-x-0 top-10 -z-10 h-72 bg-[radial-gradient(circle_at_20%_20%,rgba(245,158,11,0.12),transparent_45%),radial-gradient(circle_at_85%_0%,rgba(59,130,246,0.08),transparent_40%)]" />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-col gap-4 px-5 md:mb-10 md:flex-row md:items-end md:justify-between md:px-7"
        >
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-700">
              {data.page.eyebrow}
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">
              {data.page.title}
            </h1>
            <div className="mt-4 max-w-3xl space-y-3">
              {data.page.intro.map((paragraph) => (
                <p key={paragraph} className="text-sm leading-relaxed text-slate-600 md:text-base">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <Link
            href={`/${locale}`}
            className="inline-flex w-fit items-center gap-2 border border-slate-200 bg-white px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-700 shadow-sm transition-colors hover:border-amber-600/40 hover:text-amber-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {data.page.backHome}
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 border border-slate-200 md:mb-10"
        >
          <GlassCard className="grid gap-0 rounded-none border-0 bg-slate-50 p-0 sm:grid-cols-2 lg:grid-cols-5">
            {data.highlights.map((item) => {
              const Icon = highlightIcons[item.icon as keyof typeof highlightIcons] ?? Globe2;

              return (
                <div
                  key={item.label}
                  className="border-r border-slate-200 px-3 py-4 text-center last:border-r-0"
                >
                  <Icon className="mx-auto h-5 w-5 text-amber-600" />
                  <p className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-slate-900">
                    {item.value}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.12em] text-slate-500">{item.label}</p>
                </div>
              );
            })}
          </GlassCard>
        </motion.div>

        <GlassCard className="mb-8 rounded-none border border-slate-200 bg-white p-5 shadow-none md:mb-10 md:p-7">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-700">
            {data.page.contentsTitle}
          </h2>
          <ol className="mt-3 space-y-2">
            {data.sections.map((section, index) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-sm text-slate-700 underline decoration-amber-600/35 underline-offset-4 transition-colors hover:text-amber-800"
                >
                  {index + 1}. {section.title}
                </a>
              </li>
            ))}
          </ol>
        </GlassCard>

        <div className="space-y-0 border border-slate-200">
          {data.sections.map((section, index) => (
            <motion.article
              key={section.id}
              id={section.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="scroll-mt-28 border-b border-slate-200 last:border-b-0"
            >
              <GlassCard className="rounded-none border-0 bg-white p-5 shadow-none md:p-7">
                <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold tracking-tight text-slate-900 md:text-2xl">
                  {section.title}
                </h2>
                <div className="mt-4 space-y-3">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-sm leading-relaxed text-slate-600 md:text-base">
                      {paragraph}
                    </p>
                  ))}
                </div>
                {section.bullets && section.bullets.length > 0 ? (
                  <ul className="mt-5 space-y-2 border-t border-slate-200 pt-5">
                    {section.bullets.map((point) => (
                      <li key={point} className="flex gap-2 text-sm leading-snug text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-amber-600" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </GlassCard>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-col items-center gap-4 px-5 md:mt-10"
        >
          <p className="max-w-2xl text-center text-sm leading-relaxed text-slate-600 md:text-base">
            {data.page.ctaClosing}
          </p>
          <Link
            href={withLocaleHref(data.page.ctaHref, locale)}
            className="group inline-flex items-center gap-2 border border-amber-600/45 bg-amber-500/12 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-amber-800 transition-colors hover:bg-amber-500/20"
          >
            {data.page.ctaLabel}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
