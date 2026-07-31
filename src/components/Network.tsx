"use client";

import { motion } from "framer-motion";
import { Route } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";

import seaRoutesImage from "@/public/images/sea_routes.png";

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
  const networkImageUrl = data.networkImageUrl ?? data.mapImageUrl;

  return (
    <section id="network" className="grid min-h-full grid-rows-[1fr] bg-[#0a1730] text-white lg:grid-cols-[0.34fr_0.66fr]">
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.45 }}
        className="relative min-h-[220px] overflow-hidden border-r border-white/15"
      >
        <Image
          src={seaRoutesImage}
          alt={data.seaRoutes.title}
          fill
          // Narrow column on desktop (~0.34 of Network); full width below lg.
          // No priority — below-fold; lazy + blur keeps Hero bandwidth free.
          sizes="(max-width: 1024px) 100vw, 280px"
          className="object-cover"
          placeholder="blur"
          quality={80}
        />
        <div className="relative z-10 flex h-full flex-col justify-between p-4">
          <div className="inline-flex items-center gap-2">
            <Route className="h-4 w-4 text-amber-300 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]" />
            <h3 className="text-sm font-bold uppercase drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)] md:text-base">
              {data.seaRoutes.title}
            </h3>
          </div>
          <p className="max-w-[220px] text-xs leading-snug text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
            {data.seaRoutes.description}
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.45, delay: 0.05 }}
        className="relative min-h-[220px] overflow-hidden"
      >
        <Image
          src={networkImageUrl}
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 40vw"
          className="object-cover"
        />
      </motion.div>
    </section>
  );
}
