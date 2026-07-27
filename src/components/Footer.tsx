"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, SendHorizonal } from "lucide-react";
import { useTranslations } from "next-intl";

import GlassCard from "@/src/components/ui/GlassCard";

type FooterData = {
  logo: { primary: string; secondary: string };
  tagline: string;
  phone: string;
  email: string;
  location: string;
  contactButton: { label: string; href: string };
};

export default function Footer() {
  const t = useTranslations();

  // TODO: HARDCODED_DATA - Find and replace real links/texts/images in src/messages/en.json
  const data = t.raw("HardcodedData.footer") as FooterData;

  return (
    <footer id="contacts" className="section-shell mt-8 pb-4">
      <GlassCard className="px-6 py-6 md:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-[0.18em] text-white">
              {data.logo.primary}
            </p>
            <p className="text-xs tracking-[0.42em] text-slate-300">{data.logo.secondary}</p>
            <p className="mt-2 max-w-md text-sm text-slate-200">{data.tagline}</p>
          </div>

          <div className="grid gap-2 text-sm text-slate-200">
            <p className="inline-flex items-center gap-2">
              <Phone className="h-4 w-4 text-amber-300" />
              {data.phone}
            </p>
            <p className="inline-flex items-center gap-2">
              <Mail className="h-4 w-4 text-amber-300" />
              {data.email}
            </p>
            <p className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-amber-300" />
              {data.location}
            </p>
          </div>

          <motion.a
            href={data.contactButton.href}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-semibold text-slate-950"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 18 }}
          >
            {data.contactButton.label}
            <SendHorizonal className="h-4 w-4" />
          </motion.a>
        </div>
      </GlassCard>
    </footer>
  );
}