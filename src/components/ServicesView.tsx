"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Boxes,
  CheckCircle2,
  FileText,
  Globe2,
  ShieldCheck,
  Ship,
  TrainFront,
  Truck,
  Warehouse,
  Wheat,
} from "lucide-react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

import Footer from "@/src/components/Footer";
import Header from "@/src/components/Header";
import GlassCard from "@/src/components/ui/GlassCard";
import { withLocaleHref } from "@/src/lib/smoothScroll";

type ServiceItem = {
  icon: string;
  title: string;
  description: string;
  points: string[];
};

type ServicesPageData = {
  page: {
    eyebrow: string;
    title: string;
    intro: string[];
    backHome: string;
    ctaLabel: string;
    ctaHref: string;
  };
  items: ServiceItem[];
};

const serviceIcons = {
  boxes: Boxes,
  file: FileText,
  globe: Globe2,
  shield: ShieldCheck,
  ship: Ship,
  train: TrainFront,
  truck: Truck,
  warehouse: Warehouse,
  wheat: Wheat,
} as const;

export default function ServicesView() {
  const t = useTranslations();
  const locale = useLocale();

  const data = t.raw("HardcodedData.services") as ServicesPageData;

  return (
    <main className="pb-10">
      <Header />

      <section className="section-shell relative pt-24 md:pt-28">
        <div className="pointer-events-none absolute inset-x-0 top-10 -z-10 h-72 bg-[radial-gradient(circle_at_20%_20%,rgba(245,158,11,0.18),transparent_45%),radial-gradient(circle_at_85%_0%,rgba(59,130,246,0.14),transparent_40%)]" />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-col gap-4 px-5 md:mb-10 md:flex-row md:items-end md:justify-between md:px-7"
        >
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-300">
              {data.page.eyebrow}
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-white md:text-5xl">
              {data.page.title}
            </h1>
            <div className="mt-3 max-w-2xl space-y-3">
              {data.page.intro.map((paragraph) => (
                <p key={paragraph} className="text-sm leading-relaxed text-slate-300 md:text-base">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <Link
            href={`/${locale}`}
            className="inline-flex w-fit items-center gap-2 border border-white/15 bg-white/5 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-100 backdrop-blur-md transition-colors hover:border-amber-300/40 hover:text-amber-100"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {data.page.backHome}
          </Link>
        </motion.div>

        <div className="grid gap-0 border border-white/15 md:grid-cols-2">
          {data.items.map((service, index) => {
            const Icon = serviceIcons[service.icon as keyof typeof serviceIcons] ?? Globe2;

            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="border-b border-white/15 md:[&:nth-child(odd)]:border-r"
              >
                <GlassCard className="h-full rounded-none border-0 bg-[#071529]/70 p-5 shadow-none md:p-6">
                  <div className="flex items-start gap-3">
                    <div className="inline-flex h-10 w-10 flex-none items-center justify-center border border-amber-300/35 bg-amber-500/12 text-amber-200">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold tracking-tight text-white md:text-xl">
                        {service.title}
                      </h2>
                      {service.description ? (
                        <p className="mt-2 text-sm leading-relaxed text-slate-300">{service.description}</p>
                      ) : null}
                    </div>
                  </div>

                  {service.points.length > 0 ? (
                    <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                      {service.points.map((point) => (
                        <li key={point} className="flex gap-2 text-sm leading-snug text-slate-200">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-amber-400/90" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </GlassCard>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex justify-center px-5 md:mt-10"
        >
          <Link
            href={withLocaleHref(data.page.ctaHref, locale)}
            className="group inline-flex items-center gap-2 border border-amber-300/55 bg-amber-500/12 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-amber-100 transition-colors hover:bg-amber-500/20"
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
