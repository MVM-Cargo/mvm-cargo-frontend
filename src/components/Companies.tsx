"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useTranslations } from "next-intl";

import GlassCard from "@/src/components/ui/GlassCard";

type CompaniesData = {
  sectionTitle: string;
  items: Array<{
    title: string;
    subtitle: string;
    backgroundImageUrl: string;
    bullets: string[];
    button: { label: string; href: string };
  }>;
};

export default function Companies() {
  const t = useTranslations();

  // TODO: HARDCODED_DATA - Find and replace real links/texts/images in src/messages/en.json
  const data = t.raw("HardcodedData.companies") as CompaniesData;

  return (
    <section id="companies" className="section-shell mt-5">
      <h2 className="mb-4 text-2xl font-bold text-white md:text-3xl">{data.sectionTitle}</h2>

      <div className="grid gap-4 lg:grid-cols-3">
        {data.items.map((company, index) => (
          <motion.div
            key={company.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            whileHover={{ y: -6 }}
          >
            <GlassCard className="relative h-full overflow-hidden p-5">
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage: `url(${company.backgroundImageUrl})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-[#05070d]/95" />

              <div className="relative z-10 flex h-full flex-col">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-amber-300">{company.subtitle}</p>
                <h3 className="mt-2 text-2xl font-bold text-white">{company.title}</h3>

                <ul className="mt-4 space-y-2 text-sm text-slate-200">
                  {company.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-emerald-300" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <motion.a
                  href={company.button.href}
                  className="mt-6 inline-flex w-fit items-center gap-2 rounded-lg border border-amber-400/35 bg-amber-500/20 px-3 py-2 text-sm font-semibold text-amber-100"
                  whileHover={{ x: 3 }}
                  transition={{ type: "spring", stiffness: 310, damping: 18 }}
                >
                  {company.button.label}
                  <ArrowRight className="h-4 w-4" />
                </motion.a>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}