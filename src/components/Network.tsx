"use client";

import { motion } from "framer-motion";
import { Route } from "lucide-react";
import { useTranslations } from "next-intl";

import GlassCard from "@/src/components/ui/GlassCard";

type NetworkData = {
  sectionTitle: string;
  mapImageUrl: string;
  seaRoutesImageUrl?: string;
  networkImageUrl?: string;
  seaRoutes: { title: string; description: string };
  ourNetwork: { title: string; description: string };
};

export default function Network() {
  const t = useTranslations();

  // TODO: HARDCODED_DATA - Find and replace real links/texts/images in src/messages/en.json
  const data = t.raw("HardcodedData.network") as NetworkData;
  const seaRoutesImageUrl = data.seaRoutesImageUrl ?? data.mapImageUrl;
  const networkImageUrl = data.networkImageUrl ?? data.mapImageUrl;

  return (
    <section id="network" className="grid min-h-full grid-rows-[1fr] bg-[#0a1730] text-white lg:grid-cols-[0.34fr_0.66fr]">
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.45 }}
        className="relative overflow-hidden border-r border-white/15"
      >
        <div
          className="absolute inset-0 opacity-55"
          style={{
            backgroundImage: `url(${seaRoutesImageUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1730]/18 via-[#0a1730]/16 to-[#0a1730]/82" />
        <div className="relative z-10 flex h-full flex-col justify-between p-4">
          <div className="inline-flex items-center gap-2">
            <Route className="h-4 w-4 text-amber-300" />
            <h3 className="text-sm font-bold uppercase md:text-base">{data.seaRoutes.title}</h3>
          </div>
          <p className="max-w-[210px] text-xs leading-snug text-slate-100">{data.seaRoutes.description}</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.45, delay: 0.05 }}
        className="relative overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-55"
          style={{
            backgroundImage: `url(${networkImageUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#102342]/62 via-[#102342]/30 to-[#102342]/70" />
        <div className="relative z-10 px-5 py-4">
          <h3 className="text-sm font-bold uppercase md:text-base">{data.ourNetwork.title}</h3>
        </div>
      </motion.div>
    </section>
  );
}