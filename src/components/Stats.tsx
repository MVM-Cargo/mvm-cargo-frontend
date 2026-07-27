"use client";

import { motion } from "framer-motion";
import { Anchor, Building2, Globe2, ShieldCheck, TrainFront, Users2 } from "lucide-react";
import { useTranslations } from "next-intl";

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

export default function Stats() {
  const t = useTranslations();

  // TODO: HARDCODED_DATA - Find and replace real links/texts/images in src/messages/en.json
  const data = t.raw("HardcodedData.stats") as StatsData;

  return (
    <section className="section-shell mt-5">
      <GlassCard className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-6 lg:p-5">
        {data.items.map((stat, index) => {
          const Icon = statsIcons[stat.icon as keyof typeof statsIcons] ?? Globe2;

          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="rounded-xl border border-white/10 bg-black/20 p-3 text-center"
            >
              <Icon className="mx-auto h-5 w-5 text-amber-300" />
              <p className="mt-2 text-xl font-bold text-white">{stat.value}</p>
              <p className="text-xs uppercase tracking-[0.1em] text-slate-300">{stat.label}</p>
            </motion.div>
          );
        })}
      </GlassCard>
    </section>
  );
}