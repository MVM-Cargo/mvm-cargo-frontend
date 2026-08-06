"use client";

import { motion } from "framer-motion";
import { ArrowRight, Globe2, Ship, TrainFront, Wheat } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";

import { GLASSMORPHISM_CLASS } from "@/src/components/ui/GlassCard";
import { handleAnchorClick, withLocaleHref } from "@/src/lib/smoothScroll";

type HeroData = {
  backgroundImageUrl: string;
  headline: string;
  subheadline: string;
  features: Array<{ icon: string; title: string; description: string }>;
  buttons: Array<{ label: string; href: string; variant: "primary" | "secondary" }>;
};

const featureIcons = {
  globe: Globe2,
  train: TrainFront,
  ship: Ship,
  wheat: Wheat,
} as const;

const container = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.11,
      delayChildren: 0.15,
    },
  },
} as const;

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
} as const;

export default function Hero() {
  const t = useTranslations();
  const locale = useLocale();

  // TODO: HARDCODED_DATA - Find and replace real links/texts/images in src/messages/en.json
  const data = t.raw("HardcodedData.hero") as HeroData;

  return (
    <section id="about" className="section-shell mt-0">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative min-h-[clamp(420px,66vw,720px)] overflow-hidden border border-white/15 bg-[#05070d]"
      >
        <Image
          src={data.backgroundImageUrl}
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-contain object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(115deg, rgba(4, 10, 24, 0.74), rgba(4, 10, 24, 0.26) 50%, rgba(4, 10, 24, 0.54))",
          }}
        />

        <div className="relative z-10 px-6 pb-3 pt-24 md:-ml-[15px] md:px-12 md:pb-4 md:pt-24">
          <motion.h1
            variants={item}
            className="max-w-2xl font-[family-name:var(--font-space-grotesk)] text-2xl font-bold uppercase leading-[1.03] text-white md:text-[40px]"
          >
            {data.headline}
          </motion.h1>

          <motion.p variants={item} className="mt-4 max-w-xl text-base leading-tight text-amber-300 md:text-[27px]">
            {data.subheadline}
          </motion.p>

          <motion.div variants={item} className="mt-2 flex flex-wrap items-center gap-3">
            {data.buttons.map((button) => {
              const isPrimary = button.variant === "primary";
              const href = withLocaleHref(button.href, locale);
              return (
                <motion.a
                  key={button.label}
                  href={href}
                  onClick={href.startsWith("#") ? handleAnchorClick : undefined}
                  className={`group inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors ${
                    isPrimary
                      ? "bg-amber-500 text-slate-950 hover:bg-amber-400"
                      : `${GLASSMORPHISM_CLASS} border-white/35 text-slate-100 hover:border-white/70 hover:bg-white/10`
                  }`}
                  whileHover={isPrimary ? { y: -2, scale: 1.02 } : { y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  {button.label}
                  <ArrowRight
                    className={`h-4 w-4 transition-transform duration-300 ${
                      isPrimary ? "" : "group-hover:translate-x-1"
                    }`}
                  />
                </motion.a>
              );
            })}
          </motion.div>

          <motion.div
            variants={container}
            className="mt-5 grid w-full max-w-[680px] grid-cols-4 gap-0"
            initial="hidden"
            animate="show"
          >
            {data.features.map((feature) => {
              const Icon = featureIcons[feature.icon as keyof typeof featureIcons] ?? Globe2;

              return (
                <motion.div
                  key={feature.title}
                  variants={item}
                  className="border-r border-white/18 px-1.5 py-0.5 last:border-r-0"
                >
                  <Icon className="h-3 w-3 text-amber-300" />
                  <h3 className="mt-1 text-[9px] font-semibold uppercase tracking-[0.07em] text-white">{feature.title}</h3>
                  <p className="mt-0.5 text-[9px] leading-tight text-slate-200">{feature.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
