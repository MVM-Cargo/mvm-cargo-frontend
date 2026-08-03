"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles, X } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";

import GlassCard from "@/src/components/ui/GlassCard";

type CompanyItem = {
  title: string;
  subtitle: string;
  serviceKey: string;
  backgroundImageUrl: string;
  bullets: string[];
  button: { label: string };
  details: {
    description: string;
    coreCapabilities: string[];
    performanceHighlights: string[];
  };
};

type CompaniesData = {
  sectionTitle: string;
  modal: {
    closeLabel: string;
    coreCapabilitiesTitle: string;
    performanceHighlightsTitle: string;
  };
  items: CompanyItem[];
};

export default function Companies() {
  const t = useTranslations();
  const titleId = useId();
  const [selected, setSelected] = useState<CompanyItem | null>(null);
  const [mounted, setMounted] = useState(false);

  // TODO: HARDCODED_DATA - Find and replace real links/texts/images in src/messages/en.json
  const data = t.raw("HardcodedData.companies") as CompaniesData;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!selected) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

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
            className="group relative"
          >
            <GlassCard className="relative h-full overflow-hidden rounded-none border-x-0 border-y-0 p-5 shadow-none transition-[box-shadow] duration-500 group-hover:shadow-[inset_0_0_0_1px_rgba(245,158,11,0.4),0_0_28px_rgba(245,158,11,0.12)]">
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute inset-0 origin-center opacity-55 transition-[opacity,transform] duration-500 ease-out group-hover:scale-105 group-hover:opacity-70">
                  <Image
                    src={company.backgroundImageUrl}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/22 to-[#05070d]/70 transition-[background] duration-500 group-hover:from-black/5 group-hover:via-black/16 group-hover:to-[#05070d]/60" />

              <div className="relative z-10 flex h-full flex-col">
                <h3 className="text-2xl font-semibold uppercase text-white">{company.title}</h3>
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-amber-300">{company.subtitle}</p>

                <ul className="mt-4 space-y-1.5 text-sm text-slate-100">
                  {company.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-amber-300" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <motion.button
                  type="button"
                  onClick={() => setSelected(company)}
                  className="mt-6 inline-flex w-fit items-center gap-2 rounded-none border border-amber-300/45 bg-amber-500/20 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-amber-100"
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 310, damping: 18 }}
                >
                  {company.button.label}
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {mounted
        ? createPortal(
            <AnimatePresence>
              {selected ? (
                <motion.div
                  key={selected.serviceKey}
                  className="fixed inset-0 z-[120] flex items-center justify-center p-4 md:p-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <motion.button
                    type="button"
                    aria-label={data.modal.closeLabel}
                    className="absolute inset-0 bg-[#05070d]/72 backdrop-blur-md"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setSelected(null)}
                  />

                  <motion.div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby={titleId}
                    className="relative z-10 w-full max-w-3xl overflow-hidden border border-white/15 bg-[#07111f]/88 shadow-[0_0_0_1px_rgba(245,158,11,0.18),0_30px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl"
                    initial={{ opacity: 0, y: 28, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 18, scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 280, damping: 26, mass: 0.85 }}
                  >
                    <div className="relative h-40 overflow-hidden md:h-48">
                      <Image
                        src={selected.backgroundImageUrl}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 100vw, 768px"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07111f] via-[#07111f]/55 to-black/20" />
                      <motion.button
                        type="button"
                        onClick={() => setSelected(null)}
                        aria-label={data.modal.closeLabel}
                        className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center border border-white/20 bg-black/35 text-slate-100 backdrop-blur-md"
                        whileHover={{ scale: 1.05, borderColor: "rgba(252, 211, 77, 0.55)" }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <X className="h-4 w-4" />
                      </motion.button>
                      <div className="absolute inset-x-0 bottom-0 px-5 pb-4 md:px-7">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-300">
                          {selected.subtitle}
                        </p>
                        <h3 id={titleId} className="mt-1 text-2xl font-bold uppercase text-white md:text-3xl">
                          {selected.title}
                        </h3>
                      </div>
                    </div>

                    <div className="space-y-6 px-5 py-5 md:px-7 md:py-6">
                      <p className="max-w-2xl text-sm leading-relaxed text-slate-200 md:text-[15px]">
                        {selected.details.description}
                      </p>

                      <div className="grid gap-5 md:grid-cols-2">
                        <div>
                          <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-amber-200">
                            <Sparkles className="h-3.5 w-3.5" />
                            {data.modal.coreCapabilitiesTitle}
                          </div>
                          <ul className="space-y-2 text-sm text-slate-100">
                            {selected.details.coreCapabilities.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-amber-300" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-amber-200">
                            <Sparkles className="h-3.5 w-3.5" />
                            {data.modal.performanceHighlightsTitle}
                          </div>
                          <ul className="space-y-2 text-sm text-slate-100">
                            {selected.details.performanceHighlights.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-amber-300" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </section>
  );
}
