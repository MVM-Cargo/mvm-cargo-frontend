"use client";

import { AnimatePresence, motion, useAnimation } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles, X } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";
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

const MODAL_OPEN_DELAY_MS = 320;
const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

type LearnMoreButtonProps = {
  label: string;
  serviceKey: string;
  disabled: boolean;
  isOpening: boolean;
  onPress: () => void;
};

function LearnMoreButton({ label, serviceKey, disabled, isOpening, onPress }: LearnMoreButtonProps) {
  const [tapId, setTapId] = useState(0);
  const controls = useAnimation();

  const handleClick = () => {
    if (disabled) return;

    setTapId((current) => current + 1);
    onPress();

    void (async () => {
      await controls.start({
        scale: 0.93,
        y: 2,
        boxShadow: "inset 0 2px 10px rgba(0, 0, 0, 0.28)",
        transition: { duration: 0.08, ease: "easeOut" },
      });
      await controls.start({
        scale: 1.03,
        y: -1,
        boxShadow: "0 0 22px rgba(245, 158, 11, 0.38), inset 0 0 0 1px rgba(252, 211, 77, 0.45)",
        transition: { duration: 0.14, ease: EASE_SMOOTH },
      });
      await controls.start({
        scale: 1,
        y: 0,
        boxShadow: "0 0 0 rgba(245, 158, 11, 0)",
        transition: { type: "spring", stiffness: 520, damping: 24, mass: 0.75 },
      });
    })();
  };

  return (
    <motion.button
      type="button"
      disabled={disabled}
      onClick={handleClick}
      animate={controls}
      initial={{ scale: 1, y: 0, boxShadow: "0 0 0 rgba(245, 158, 11, 0)" }}
      whileHover={
        disabled
          ? undefined
          : {
              x: 3,
              borderColor: "rgba(252, 211, 77, 0.75)",
              backgroundColor: "rgba(245, 158, 11, 0.32)",
            }
      }
      transition={{ type: "spring", stiffness: 380, damping: 22 }}
      className="relative mt-6 inline-flex w-fit items-center gap-2 overflow-hidden rounded-none border border-amber-300/45 bg-amber-500/20 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-amber-100 will-change-transform disabled:pointer-events-none"
    >
      <AnimatePresence>
        {tapId > 0 ? (
          <>
            <motion.span
              key={`ripple-${serviceKey}-${tapId}`}
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-100/45"
              initial={{ scale: 0, opacity: 0.75 }}
              animate={{ scale: 14, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.52, ease: EASE_SMOOTH }}
            />
            <motion.span
              key={`shine-${serviceKey}-${tapId}`}
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-1/2 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/30 to-transparent"
              initial={{ x: "-180%" }}
              animate={{ x: "320%" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.46, ease: EASE_SMOOTH, delay: 0.04 }}
            />
            <motion.span
              key={`ring-${serviceKey}-${tapId}`}
              aria-hidden
              className="pointer-events-none absolute inset-0 z-[1] border border-amber-200/70"
              initial={{ opacity: 0.85, scale: 1 }}
              animate={{ opacity: 0, scale: 1.18 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.42, ease: "easeOut" }}
            />
          </>
        ) : null}
      </AnimatePresence>

      <motion.span
        className="relative z-10"
        animate={isOpening ? { opacity: [1, 0.72, 1], letterSpacing: "0.1em" } : { opacity: 1, letterSpacing: "0.08em" }}
        transition={{ duration: 0.32, ease: "easeInOut" }}
      >
        {label}
      </motion.span>

      <motion.span
        className="relative z-10 inline-flex overflow-hidden"
        animate={isOpening ? { x: [0, 6, 3, 9] } : { x: 0 }}
        transition={{ duration: MODAL_OPEN_DELAY_MS / 1000, times: [0, 0.32, 0.62, 1], ease: EASE_SMOOTH }}
      >
        <ArrowRight className="h-4 w-4" />
        {isOpening ? (
          <motion.span
            aria-hidden
            className="absolute inset-0 text-amber-200/80"
            initial={{ opacity: 0.8, x: -10 }}
            animate={{ opacity: 0, x: 14 }}
            transition={{ duration: 0.34, ease: "easeOut", repeat: 1, repeatDelay: 0.04 }}
          >
            <ArrowRight className="h-4 w-4" />
          </motion.span>
        ) : null}
      </motion.span>
    </motion.button>
  );
}

export default function Companies() {
  const t = useTranslations();
  const titleId = useId();
  const [selected, setSelected] = useState<CompanyItem | null>(null);
  const [mounted, setMounted] = useState(false);
  const [openingKey, setOpeningKey] = useState<string | null>(null);
  const openTimerRef = useRef<number | null>(null);

  // TODO: HARDCODED_DATA - Find and replace real links/texts/images in src/messages/en.json
  const data = t.raw("HardcodedData.companies") as CompaniesData;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
    };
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

  const openCompany = (company: CompanyItem) => {
    if (openingKey || selected) return;

    setOpeningKey(company.serviceKey);

    openTimerRef.current = window.setTimeout(() => {
      setSelected(company);
      setOpeningKey(null);
      openTimerRef.current = null;
    }, MODAL_OPEN_DELAY_MS);
  };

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
                <p className="text-sm font-semibold tracking-[0.04em] text-amber-300">{company.subtitle}</p>

                <ul className="mt-4 space-y-1.5 text-sm text-slate-100">
                  {company.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-amber-300" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <LearnMoreButton
                  label={company.button.label}
                  serviceKey={company.serviceKey}
                  disabled={Boolean(openingKey)}
                  isOpening={openingKey === company.serviceKey}
                  onPress={() => openCompany(company)}
                />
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
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <motion.button
                    type="button"
                    aria-label={data.modal.closeLabel}
                    className="absolute inset-0 bg-[#05070d]/72 backdrop-blur-md"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    onClick={() => setSelected(null)}
                  />

                  <motion.div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby={titleId}
                    className="relative z-10 w-full max-w-3xl overflow-hidden border border-white/15 bg-[#07111f]/88 shadow-[0_0_0_1px_rgba(245,158,11,0.18),0_30px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl"
                    initial={{ opacity: 0, y: 36, scale: 0.92, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: 22, scale: 0.96, filter: "blur(4px)" }}
                    transition={{ type: "spring", stiffness: 240, damping: 28, mass: 0.9, delay: 0.06 }}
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
                        <p className="text-xs font-semibold tracking-[0.06em] text-amber-300">
                          {selected.subtitle}
                        </p>
                        <h3 id={titleId} className="mt-1 text-2xl font-bold uppercase text-white md:text-3xl">
                          {selected.title}
                        </h3>
                      </div>
                    </div>

                    <motion.div
                      className="space-y-6 px-5 py-5 md:px-7 md:py-6"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.14, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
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
                    </motion.div>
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
