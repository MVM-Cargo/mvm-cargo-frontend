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
    <section id="services" className="section-shell mt-8">
      <h2 className="mb-4 text-2xl font-bold text-white md:text-3xl">{data.sectionTitle}</h2>

      <motion.div
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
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
              variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              whileHover={{ y: -4, scale: 1.01 }}
            >
              <GlassCard className="h-full p-5">
                <Icon className="h-6 w-6 text-amber-300" />
                <h3 className="mt-3 text-base font-semibold text-white">{service.title}</h3>
              </GlassCard>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}