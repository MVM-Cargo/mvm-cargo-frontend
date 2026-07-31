"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";

import GlassCard from "@/src/components/ui/GlassCard";
import { handleAnchorClick } from "@/src/lib/smoothScroll";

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
    <section id="companies" className="section-shell mt-0">
      <div className="grid gap-0 border border-white/15 border-t-0 lg:grid-cols-3">
        {data.items.map((company, index) => (
          <motion.div
            key={company.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            whileHover={{ y: -6 }}
          >
            <GlassCard className="relative h-full overflow-hidden rounded-none border-x-0 border-y-0 p-5 shadow-none">
              <div className="absolute inset-0 opacity-55">
                <Image
                  src={company.backgroundImageUrl}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/22 to-[#05070d]/70" />

              <div className="relative z-10 flex h-full flex-col">
                <h3 className="text-3xl font-bold uppercase text-white">{company.title}</h3>
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-amber-300">{company.subtitle}</p>

                <ul className="mt-4 space-y-1.5 text-sm text-slate-100">
                  {company.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-amber-300" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <motion.a
                  href={company.button.href}
                  onClick={handleAnchorClick}
                  className="mt-6 inline-flex w-fit items-center gap-2 rounded-none border border-amber-300/45 bg-amber-500/20 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-amber-100"
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.97 }}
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
