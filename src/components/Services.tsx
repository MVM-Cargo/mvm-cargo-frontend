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
import { useState } from "react";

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
  const [activeIndex, setActiveIndex] = useState(0);

  // TODO: HARDCODED_DATA - Find and replace real links/texts/images in src/messages/en.json
  const data = t.raw("HardcodedData.services") as ServicesData;

  return (
    <section id="services" className="border-r border-white/15 bg-white">
      <h2 className="border-b border-slate-200 px-6 py-3 text-lg font-bold uppercase tracking-[0.06em] text-slate-900">
        {data.sectionTitle}
      </h2>

      <motion.div
        className="grid divide-x divide-y divide-slate-200 border-b border-slate-200 sm:grid-cols-2 lg:grid-cols-4"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.07 } },
        }}
      >
        {data.items.map((service, index) => {
          const Icon = serviceIcons[service.icon as keyof typeof serviceIcons] ?? Globe2;
          const isActive = index === activeIndex;

          return (
            <motion.button
              key={service.title}
              type="button"
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
              className="relative w-full border-0 bg-white p-0 text-left"
              variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              whileTap={{ scale: 0.985 }}
            >
              <GlassCard
                className={`relative h-full overflow-hidden rounded-none border-0 bg-white p-4 shadow-none backdrop-blur-none transition-[box-shadow,background-color] duration-300 ${
                  isActive
                    ? "bg-amber-50/80 shadow-[inset_3px_0_0_0_#f59e0b,0_0_0_1px_rgba(245,158,11,0.35),0_0_24px_rgba(245,158,11,0.18)]"
                    : ""
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="service-active-fill"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-amber-400/18 via-amber-300/10 to-transparent"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  />
                ) : null}
                <div className="relative z-10">
                  <Icon className={`h-5 w-5 ${isActive ? "text-amber-600" : "text-slate-700"}`} />
                  <h3
                    className={`mt-2 text-[11px] font-semibold uppercase tracking-[0.06em] ${
                      isActive ? "text-slate-900" : "text-slate-800"
                    }`}
                  >
                    {service.title}
                  </h3>
                </div>
              </GlassCard>
            </motion.button>
          );
        })}
      </motion.div>
    </section>
  );
}
