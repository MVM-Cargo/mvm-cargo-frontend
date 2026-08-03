"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, SendHorizonal } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import GlassCard from "@/src/components/ui/GlassCard";
import { withLocaleHref } from "@/src/lib/smoothScroll";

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
  const locale = useLocale();
  const [highlighted, setHighlighted] = useState(false);

  // TODO: HARDCODED_DATA - Find and replace real links/texts/images in src/messages/en.json
  const data = t.raw("HardcodedData.footer") as FooterData;

  useEffect(() => {
    const target = document.getElementById("contacts");
    if (!target) return;

    const onHighlight = () => {
      setHighlighted(true);
      window.setTimeout(() => setHighlighted(false), 1600);
    };

    target.addEventListener("mvm:highlight", onHighlight);
    return () => target.removeEventListener("mvm:highlight", onHighlight);
  }, []);

  return (
    <footer id="contacts" className="section-shell mt-0 pb-4">
      <GlassCard
        className={`rounded-none border-x border-b border-t-0 border-white/15 bg-[#071529] px-5 py-3 shadow-none backdrop-blur-none transition-[box-shadow] duration-500 md:px-6 ${
          highlighted
            ? "shadow-[0_0_0_1px_rgba(245,158,11,0.65),0_0_36px_rgba(245,158,11,0.28)]"
            : ""
        }`}
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold tracking-[0.18em] text-white">
              {data.logo.primary}
            </p>
            <p className="text-[10px] tracking-[0.42em] text-slate-300">{data.logo.secondary}</p>
            <p className="mt-1 max-w-md text-xs uppercase tracking-[0.08em] text-slate-200">{data.tagline}</p>
          </div>

          <div
            className={`grid gap-2 text-sm text-slate-100 transition-[box-shadow,background-color] duration-500 lg:grid-flow-col lg:items-center lg:gap-7 ${
              highlighted ? "rounded-sm bg-amber-400/10 px-2 py-1.5 shadow-[inset_0_0_0_1px_rgba(245,158,11,0.45)]" : ""
            }`}
          >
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
            href={withLocaleHref(data.contactButton.href, locale)}
            className="inline-flex items-center justify-center gap-2 rounded-none border border-amber-300/55 bg-amber-500/15 px-5 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-amber-100"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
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
