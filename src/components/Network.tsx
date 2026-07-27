"use client";

import { motion } from "framer-motion";
import { MapPinned, Route } from "lucide-react";
import { useTranslations } from "next-intl";

import GlassCard from "@/src/components/ui/GlassCard";

type NetworkData = {
  sectionTitle: string;
  mapImageUrl: string;
  seaRoutes: { title: string; description: string };
  ourNetwork: { title: string; description: string };
};

export default function Network() {
  const t = useTranslations();

  // TODO: HARDCODED_DATA - Find and replace real links/texts/images in src/messages/en.json
  const data = t.raw("HardcodedData.network") as NetworkData;

  return (
    <section id="network" className="section-shell mt-8">
      <h2 className="mb-4 text-2xl font-bold text-white md:text-3xl">{data.sectionTitle}</h2>

      <GlassCard className="relative overflow-hidden p-5 md:p-8">
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage: `url(${data.mapImageUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#060b18]/95 via-[#060b18]/78 to-[#0d1628]/90" />

        <div className="relative z-10 grid gap-4 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45 }}
          >
            <GlassCard className="h-full p-5">
              <Route className="h-5 w-5 text-amber-300" />
              <h3 className="mt-3 text-xl font-bold text-white">{data.seaRoutes.title}</h3>
              <p className="mt-2 text-sm text-slate-200">{data.seaRoutes.description}</p>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, delay: 0.05 }}
          >
            <GlassCard className="h-full p-5">
              <MapPinned className="h-5 w-5 text-cyan-300" />
              <h3 className="mt-3 text-xl font-bold text-white">{data.ourNetwork.title}</h3>
              <p className="mt-2 text-sm text-slate-200">{data.ourNetwork.description}</p>
            </GlassCard>
          </motion.div>
        </div>
      </GlassCard>
    </section>
  );
}