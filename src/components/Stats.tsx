"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { Anchor, Building2, Globe2, ShieldCheck, TrainFront, Users2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";

import GlassCard from "@/src/components/ui/GlassCard";

type StatsData = {
  items: Array<{ icon: string; value: string; label: string }>;
};

const statsIcons = {
  anchor: Anchor,
  building: Building2,
  globe: Globe2,
  shield: ShieldCheck,
  train: TrainFront,
  users: Users2,
} as const;

function parseStatValue(value: string) {
  if (value.includes("/")) {
    return { kind: "static" as const, display: value };
  }

  const match = value.match(/^([\d\s]+)(.*)$/);
  if (!match) {
    return { kind: "static" as const, display: value };
  }

  const numeric = Number(match[1].replace(/\s/g, ""));
  if (Number.isNaN(numeric)) {
    return { kind: "static" as const, display: value };
  }

  return {
    kind: "numeric" as const,
    target: numeric,
    suffix: match[2] ?? "",
    spaced: /\s/.test(match[1]),
  };
}

function formatCount(value: number, spaced: boolean) {
  const rounded = Math.round(value);
  if (!spaced) return String(rounded);
  return rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

const statValueClassName = "mt-1.5 text-1xl font-semibold uppercase leading-none text-white";

function AnimatedStatValue({ value }: { value: string }) {
  const parsed = parseStatValue(value);
  const target = parsed.kind === "numeric" ? parsed.target : 0;
  const suffix = parsed.kind === "numeric" ? parsed.suffix : "";
  const spaced = parsed.kind === "numeric" ? parsed.spaced : false;
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const motionValue = useMotionValue(0);
  const display = useTransform(motionValue, (latest) => `${formatCount(latest, spaced)}${suffix}`);

  useEffect(() => {
    if (!inView || parsed.kind !== "numeric") return;

    const controls = animate(motionValue, target, {
      duration: 1.5,
      ease: "easeOut",
    });

    return controls.stop;
  }, [inView, motionValue, parsed.kind, target]);

  if (parsed.kind === "static") {
    return (
      <p ref={ref} className={statValueClassName}>
        {value}
      </p>
    );
  }

  return (
    <motion.p ref={ref} className={statValueClassName}>
      {display}
    </motion.p>
  );
}

export default function Stats() {
  const t = useTranslations();

  // TODO: HARDCODED_DATA - Find and replace real links/texts/images in src/messages/en.json
  const data = t.raw("HardcodedData.stats") as StatsData;

  return (
    <section className="section-shell mt-0">
      <GlassCard className="grid gap-0 rounded-none border-x border-b border-t-0 border-white/15 bg-[#081731]/92 p-0 sm:grid-cols-2 lg:grid-cols-6">
        {data.items.map((stat, index) => {
          const Icon = statsIcons[stat.icon as keyof typeof statsIcons] ?? Globe2;

          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="border-r border-white/15 bg-transparent px-3 py-3 text-center last:border-r-0"
            >
              <Icon className="mx-auto h-5 w-5 text-slate-100" />
              <AnimatedStatValue value={stat.value} />
              <p className="text-[10px] uppercase tracking-[0.12em] text-slate-300">{stat.label}</p>
            </motion.div>
          );
        })}
      </GlassCard>
    </section>
  );
}
