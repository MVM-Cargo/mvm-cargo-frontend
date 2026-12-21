"use client";

import { motion } from "framer-motion";
import { Route } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";

import seaRoutesImage from "@/public/images/sea_routes.png";
import networkImage from "@/public/images/network.png";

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

  return (
    <section id="network" className="grid bg-slate-100 text-white lg:grid-cols-2">
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.45 }}
        className="relative min-h-[280px] overflow-hidden border-b border-slate-200 lg:min-h-[380px] lg:border-b-0 lg:border-r"
      >
        <Image
          src={seaRoutesImage}
          alt={data.seaRoutes.title}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-fill"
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
        className="relative min-h-[280px] overflow-hidden lg:min-h-[380px]"
      >
        <Image
          src={networkImage}
          alt={data.ourNetwork.title}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-fill"
          placeholder="blur"
          quality={80}
        />
      </motion.div>
    </section>
  );
}
