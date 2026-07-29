"use client";

import { motion } from "framer-motion";
import {
  Boxes,
  FileText,
  Globe2,
  ShieldCheck,
  Ship,
  TrainFront,
  Truck,
  Warehouse,
  Wheat,
} from "lucide-react";
import { useTranslations } from "next-intl";

import GlassCard from "@/src/components/ui/GlassCard";

type ServicesData = {
  sectionTitle: string;
  items: Array<{ icon: string; title: string }>;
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

export default function Services() {
  const t = useTranslations();

  // TODO: HARDCODED_DATA - Find and replace real links/texts/images in src/messages/en.json
  const data = t.raw("HardcodedData.services") as ServicesData;

  return (
    <section id="services" className="border-r border-white/15 bg-white">
      <h2 className="border-b border-slate-200 px-6 py-3 text-lg font-bold uppercase tracking-[0.06em] text-slate-900">
        {data.sectionTitle}
      </h2>

      <motion.div
        className="grid gap-[0.5px] bg-slate-300 sm:grid-cols-2 lg:grid-cols-4"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.07 } },
        }}
      >
        {data.items.map((service) => {
          const Icon = serviceIcons[service.icon as keyof typeof serviceIcons] ?? Globe2;

          return (
            <motion.div
              key={service.title}
              className="bg-white"
              variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              whileHover={{ y: -4, scale: 1.01 }}
            >
              <GlassCard className="h-full rounded-none border-0 bg-white p-4 shadow-none backdrop-blur-none">
                <Icon className="h-5 w-5 text-slate-700" />
                <h3 className="mt-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-800">{service.title}</h3>
              </GlassCard>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}