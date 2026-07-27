"use client";

import { motion } from "framer-motion";
import { ArrowRight, Globe2, Ship, TrainFront, Wheat } from "lucide-react";
import { useTranslations } from "next-intl";

import { GLASSMORPHISM_CLASS } from "@/src/components/ui/GlassCard";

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

  // TODO: HARDCODED_DATA - Find and replace real links/texts/images in src/messages/en.json
  const data = t.raw("HardcodedData.hero") as HeroData;

  return (
    <section id="about" className="section-shell mt-4">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative overflow-hidden rounded-[28px] border border-white/10"
        style={{
          backgroundImage: `linear-gradient(115deg, rgba(4, 10, 24, 0.88), rgba(4, 10, 24, 0.5) 45%, rgba(4, 10, 24, 0.78)), url(${data.backgroundImageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="px-6 pb-7 pt-14 md:px-12 md:pb-10 md:pt-20">
          <motion.h1
            variants={item}
            className="max-w-3xl font-[family-name:var(--font-space-grotesk)] text-4xl font-bold leading-tight text-white md:text-6xl"
          >
            {data.headline}
          </motion.h1>

          <motion.p variants={item} className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 md:text-lg">
            {data.subheadline}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            {data.buttons.map((button) => {
              const isPrimary = button.variant === "primary";
              return (
                <motion.a
                  key={button.label}
                  href={button.href}
                  className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors ${isPrimary
                      ? "bg-amber-500 text-slate-950 hover:bg-amber-400"
                      : `${GLASSMORPHISM_CLASS} text-slate-100 hover:bg-white/10`
                    }`}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  {button.label}
                  <ArrowRight className="h-4 w-4" />
                </motion.a>
              );
            })}
          </motion.div>

          <motion.div
            variants={container}
            className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
            initial="hidden"
            animate="show"
          >
            {data.features.map((feature) => {
              const Icon = featureIcons[feature.icon as keyof typeof featureIcons] ?? Globe2;

              return (
                <motion.div key={feature.title} variants={item} className={`${GLASSMORPHISM_CLASS} p-4`}>
                  <Icon className="h-5 w-5 text-amber-300" />
                  <h3 className="mt-3 text-sm font-semibold text-white">{feature.title}</h3>
                  <p className="mt-1 text-xs text-slate-300">{feature.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}