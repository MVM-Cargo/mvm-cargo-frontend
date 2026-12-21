"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Mail, MapPin, SendHorizonal, ShieldCheck } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import GlassCard from "@/src/components/ui/GlassCard";
import { SHOW_NON_EMAIL_CONTACTS } from "@/src/lib/contactChannels";
import { externalLinkProps, withLocaleHref } from "@/src/lib/smoothScroll";

type FooterLocation = {
  id: string;
  label: string;
  company: string;
  address: string;
  emails: string[];
};

type FooterData = {
  logo: { primary: string; secondary: string };
  tagline: string;
  email: string;
  locations: FooterLocation[];
  contactButton: { label: string; href: string };
  support247: { value: string; label: string };
};

type PopoverPosition = {
  left: number;
  top: number;
};

function LocationTrigger({
  location,
  open,
  onOpen,
  onClose,
}: {
  location: FooterLocation;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  const titleId = useId();
  const triggerRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const [position, setPosition] = useState<PopoverPosition | null>(null);

  const clearCloseTimer = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimer.current = window.setTimeout(() => onClose(), 120);
  };

  const keepOpen = () => {
    clearCloseTimer();
    onOpen();
  };

  useEffect(() => {
    setMounted(true);
    return () => clearCloseTimer();
  }, []);

  useLayoutEffect(() => {
    if (!open || !triggerRef.current) {
      setPosition(null);
      return;
    }

    const updatePosition = () => {
      const rect = triggerRef.current?.getBoundingClientRect();
      if (!rect) return;
      setPosition({
        left: rect.left + rect.width / 2,
        top: rect.top - 8,
      });
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open]);

  return (
    <div
      ref={triggerRef}
      className="relative"
      onMouseEnter={keepOpen}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        className="inline-flex items-center gap-2 text-left transition-colors hover:text-amber-700"
        aria-expanded={open}
        aria-haspopup="dialog"
        onFocus={keepOpen}
        onBlur={(event) => {
          if (!event.currentTarget.parentElement?.contains(event.relatedTarget as Node | null)) {
            scheduleClose();
          }
        }}
        onClick={keepOpen}
      >
        <MapPin className="h-4 w-4 flex-none text-amber-600" />
        <span className="underline decoration-amber-600/35 underline-offset-4">{location.label}</span>
      </button>

      {mounted
        ? createPortal(
            <AnimatePresence>
              {open && position ? (
                <motion.div
                  key={location.id}
                  role="dialog"
                  aria-labelledby={titleId}
                  className="fixed z-[120] w-[min(18.5rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-full border border-slate-200 bg-white px-3.5 py-3 shadow-[0_12px_40px_rgba(15,23,42,0.12)] backdrop-blur-xl"
                  style={{ left: position.left, top: position.top }}
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  onMouseEnter={keepOpen}
                  onMouseLeave={scheduleClose}
                >
                  <div className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-b border-r border-slate-200 bg-white" />
                  <h3
                    id={titleId}
                    className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold tracking-[0.03em] text-slate-900"
                  >
                    {location.company}
                  </h3>
                  <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-slate-600">
                    {location.address}
                  </p>
                  <div className="mt-2.5 space-y-1.5">
                    {location.emails.map((email) => (
                      <a
                        key={email}
                        href={`mailto:${email}`}
                        className="inline-flex items-center gap-1.5 text-xs text-amber-800 transition-colors hover:text-amber-700"
                      >
                        <Mail className="h-3.5 w-3.5 text-amber-600" />
                        <span className="underline decoration-amber-600/40 underline-offset-2">{email}</span>
                      </a>
                    ))}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </div>
  );
}

export default function Footer() {
  const t = useTranslations();
  const locale = useLocale();
  const [highlighted, setHighlighted] = useState(false);
  const [openLocationId, setOpenLocationId] = useState<string | null>(null);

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
        className={`rounded-none border-x border-b border-t-0 border-slate-200 bg-white px-5 py-3 shadow-none backdrop-blur-none transition-[box-shadow] duration-500 md:px-6 ${
          highlighted
            ? "shadow-[0_0_0_1px_rgba(217,119,6,0.55),0_0_28px_rgba(245,158,11,0.18)]"
            : ""
        }`}
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold tracking-[0.18em] text-slate-900">
              {data.logo.primary}
            </p>
            <p className="text-[10px] tracking-[0.42em] text-slate-500">{data.logo.secondary}</p>
            <p className="mt-1 max-w-md text-xs uppercase tracking-[0.08em] text-slate-600">{data.tagline}</p>
          </div>

          <div
            className={`grid gap-2 text-sm text-slate-700 transition-[box-shadow,background-color] duration-500 lg:grid-flow-col lg:items-center lg:gap-7 ${
              highlighted ? "rounded-sm bg-amber-400/15 px-2 py-1.5 shadow-[inset_0_0_0_1px_rgba(217,119,6,0.4)]" : ""
            }`}
          >
            <a
              href={`mailto:${data.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-amber-700"
            >
              <Mail className="h-4 w-4 text-amber-600" />
              <span className="underline decoration-amber-600/35 underline-offset-4">{data.email}</span>
            </a>
            {SHOW_NON_EMAIL_CONTACTS
              ? data.locations.map((location) => (
                  <LocationTrigger
                    key={location.id}
                    location={location}
                    open={openLocationId === location.id}
                    onOpen={() => setOpenLocationId(location.id)}
                    onClose={() => setOpenLocationId((current) => (current === location.id ? null : current))}
                  />
                ))
              : null}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:justify-end">
            <div className="inline-flex items-center gap-2.5 border border-slate-200 bg-slate-50 px-3.5 py-2 text-slate-700">
              <ShieldCheck className="h-4 w-4 text-amber-600" />
              <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold tracking-wide text-slate-900">
                {data.support247.value}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                {data.support247.label}
              </span>
            </div>

            <motion.a
              href={withLocaleHref(data.contactButton.href, locale)}
              {...externalLinkProps(data.contactButton.href)}
              className="inline-flex items-center justify-center gap-2 rounded-none border border-amber-600/45 bg-amber-500/15 px-5 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-amber-800"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 320, damping: 18 }}
            >
              {data.contactButton.label}
              <SendHorizonal className="h-4 w-4" />
            </motion.a>
          </div>
        </div>
      </GlassCard>
    </footer>
  );
}
