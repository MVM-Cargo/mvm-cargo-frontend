"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  Send,
  SendHorizonal,
} from "lucide-react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { type FormEvent, type ReactNode, useEffect, useMemo, useState } from "react";

import GlassCard from "@/src/components/ui/GlassCard";
import Header from "@/src/components/Header";

type FieldOption = { value: string; label: string };

type ContactData = {
  eyebrow: string;
  title: string;
  subtitle: string;
  form: {
    inquiryType: { label: string; placeholder: string; options: FieldOption[] };
    cargoDescription: { label: string; placeholder: string };
    serviceType: { label: string; placeholder: string; options: FieldOption[] };
    shipFrom: { label: string; placeholder: string };
    shipTo: { label: string; placeholder: string };
    name: { label: string; placeholder: string };
    email: { label: string; placeholder: string };
    company: { label: string; placeholder: string };
    otherContact: {
      label: string;
      placeholder: string;
      usernamePlaceholder: string;
      options: FieldOption[];
    };
    message: { label: string; placeholder: string };
    submit: string;
    submitting: string;
    successTitle: string;
    successBody: string;
    requiredError: string;
  };
  sidebar: {
    title: string;
    description: string;
    whatsapp: { label: string; description: string; cta: string; template: string };
    telegram: { label: string; description: string; cta: string; username: string };
    phone: { label: string; cta: string };
    email: { label: string; cta: string };
  };
  backHome: string;
};

type FooterContact = {
  phone: string;
  email: string;
};

const fieldClassName =
  "w-full border border-white/12 bg-white/5 px-3.5 py-2.5 text-sm text-slate-100 outline-none backdrop-blur-md transition-[border-color,box-shadow,background-color] duration-300 placeholder:text-slate-400 focus:border-amber-300/55 focus:bg-white/[0.07] focus:shadow-[0_0_0_1px_rgba(245,158,11,0.28),0_0_24px_rgba(245,158,11,0.12)]";

const labelClassName = "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-300";

function toTelHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

function toWhatsAppHref(phone: string, template: string) {
  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(template)}`;
}

function FieldShell({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}

export default function ContactView({ initialService = "" }: { initialService?: string }) {
  const t = useTranslations();
  const locale = useLocale();
  const data = t.raw("HardcodedData.contact") as ContactData;
  const footer = t.raw("HardcodedData.footer") as FooterContact;

  const serviceOptions = data.form.serviceType.options;
  const resolvedService = useMemo(() => {
    const match = serviceOptions.find((option) => option.value === initialService);
    return match?.value ?? "";
  }, [initialService, serviceOptions]);

  const [inquiryType, setInquiryType] = useState("");
  const [cargoDescription, setCargoDescription] = useState("");
  const [serviceType, setServiceType] = useState(resolvedService);
  const [shipFrom, setShipFrom] = useState("");
  const [shipTo, setShipTo] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [otherChannel, setOtherChannel] = useState("");
  const [otherContactValue, setOtherContactValue] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setServiceType(resolvedService);
  }, [resolvedService]);

  const whatsappHref = toWhatsAppHref(footer.phone, data.sidebar.whatsapp.template);
  const telegramHref = `https://t.me/${data.sidebar.telegram.username}`;
  const phoneHref = toTelHref(footer.phone);
  const emailHref = `mailto:${footer.email}`;

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!cargoDescription.trim() || !shipFrom.trim() || !shipTo.trim()) {
      setError(data.form.requiredError);
      return;
    }

    setError("");
    setSubmitting(true);

    await new Promise((resolve) => window.setTimeout(resolve, 700));

    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <main className="pb-10">
      <Header />

      <section className="section-shell relative pt-24 md:pt-28">
        <div className="pointer-events-none absolute inset-x-0 top-10 -z-10 h-72 bg-[radial-gradient(circle_at_20%_20%,rgba(245,158,11,0.18),transparent_45%),radial-gradient(circle_at_85%_0%,rgba(59,130,246,0.14),transparent_40%)]" />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 flex flex-col gap-4 px-5 md:mb-8 md:flex-row md:items-end md:justify-between md:px-7"
        >
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-300">{data.eyebrow}</p>
            <h1 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-white md:text-5xl">
              {data.title}
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 md:text-base">{data.subtitle}</p>
          </div>

          <Link
            href={`/${locale}`}
            className="inline-flex w-fit items-center gap-2 border border-white/15 bg-white/5 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-100 backdrop-blur-md transition-colors hover:border-amber-300/40 hover:text-amber-100"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {data.backHome}
          </Link>
        </motion.div>

        <div className="grid gap-0 border border-white/15 lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,0.7fr)]">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <GlassCard className="h-full rounded-none border-0 bg-[#071529]/70 p-5 shadow-none md:p-7">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  className="flex min-h-[420px] flex-col items-start justify-center"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center border border-amber-300/45 bg-amber-500/15 text-amber-200">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 text-2xl font-bold text-white">{data.form.successTitle}</h2>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">{data.form.successBody}</p>
                </motion.div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-4" noValidate>
                  <FieldShell>
                    <label className={labelClassName} htmlFor="inquiryType">
                      {data.form.inquiryType.label}
                    </label>
                    <select
                      id="inquiryType"
                      value={inquiryType}
                      onChange={(event) => setInquiryType(event.target.value)}
                      className={`${fieldClassName} appearance-none`}
                    >
                      <option value="" className="bg-[#0b1220]">
                        {data.form.inquiryType.placeholder}
                      </option>
                      {data.form.inquiryType.options.map((option) => (
                        <option key={option.value} value={option.value} className="bg-[#0b1220]">
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </FieldShell>

                  <FieldShell>
                    <label className={labelClassName} htmlFor="cargoDescription">
                      {data.form.cargoDescription.label}
                    </label>
                    <input
                      id="cargoDescription"
                      type="text"
                      required
                      value={cargoDescription}
                      onChange={(event) => setCargoDescription(event.target.value)}
                      placeholder={data.form.cargoDescription.placeholder}
                      className={fieldClassName}
                    />
                  </FieldShell>

                  <FieldShell>
                    <label className={labelClassName} htmlFor="serviceType">
                      {data.form.serviceType.label}
                    </label>
                    <select
                      id="serviceType"
                      value={serviceType}
                      onChange={(event) => setServiceType(event.target.value)}
                      className={`${fieldClassName} appearance-none`}
                    >
                      <option value="" className="bg-[#0b1220]">
                        {data.form.serviceType.placeholder}
                      </option>
                      {serviceOptions.map((option) => (
                        <option key={option.value} value={option.value} className="bg-[#0b1220]">
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </FieldShell>

                  <div className="grid gap-4 md:grid-cols-2">
                    <FieldShell>
                      <label className={labelClassName} htmlFor="shipFrom">
                        {data.form.shipFrom.label}
                      </label>
                      <input
                        id="shipFrom"
                        type="text"
                        required
                        value={shipFrom}
                        onChange={(event) => setShipFrom(event.target.value)}
                        placeholder={data.form.shipFrom.placeholder}
                        className={fieldClassName}
                      />
                    </FieldShell>
                    <FieldShell>
                      <label className={labelClassName} htmlFor="shipTo">
                        {data.form.shipTo.label}
                      </label>
                      <input
                        id="shipTo"
                        type="text"
                        required
                        value={shipTo}
                        onChange={(event) => setShipTo(event.target.value)}
                        placeholder={data.form.shipTo.placeholder}
                        className={fieldClassName}
                      />
                    </FieldShell>
                  </div>

                  <div className="grid gap-4 md:grid-cols-3">
                    <FieldShell>
                      <label className={labelClassName} htmlFor="name">
                        {data.form.name.label}
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder={data.form.name.placeholder}
                        className={fieldClassName}
                      />
                    </FieldShell>
                    <FieldShell>
                      <label className={labelClassName} htmlFor="email">
                        {data.form.email.label}
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder={data.form.email.placeholder}
                        className={fieldClassName}
                      />
                    </FieldShell>
                    <FieldShell>
                      <label className={labelClassName} htmlFor="company">
                        {data.form.company.label}
                      </label>
                      <input
                        id="company"
                        type="text"
                        value={company}
                        onChange={(event) => setCompany(event.target.value)}
                        placeholder={data.form.company.placeholder}
                        className={fieldClassName}
                      />
                    </FieldShell>
                  </div>

                  <div className="grid items-end gap-4 md:grid-cols-2">
                    <FieldShell>
                      <label className={labelClassName} htmlFor="otherChannel">
                        {data.form.otherContact.label}
                      </label>
                      <select
                        id="otherChannel"
                        value={otherChannel}
                        onChange={(event) => setOtherChannel(event.target.value)}
                        className={`${fieldClassName} appearance-none`}
                      >
                        <option value="" className="bg-[#0b1220]">
                          {data.form.otherContact.placeholder}
                        </option>
                        {data.form.otherContact.options.map((option) => (
                          <option key={option.value} value={option.value} className="bg-[#0b1220]">
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </FieldShell>
                    <FieldShell>
                      <label className="sr-only" htmlFor="otherContactValue">
                        {data.form.otherContact.usernamePlaceholder}
                      </label>
                      <input
                        id="otherContactValue"
                        type="text"
                        value={otherContactValue}
                        onChange={(event) => setOtherContactValue(event.target.value)}
                        placeholder={data.form.otherContact.usernamePlaceholder}
                        className={fieldClassName}
                      />
                    </FieldShell>
                  </div>

                  <FieldShell>
                    <label className={labelClassName} htmlFor="message">
                      {data.form.message.label}
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      placeholder={data.form.message.placeholder}
                      className={`${fieldClassName} resize-y min-h-[120px]`}
                    />
                  </FieldShell>

                  {error ? <p className="text-sm text-amber-200">{error}</p> : null}

                  <motion.button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 border border-amber-300/65 bg-amber-500/30 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-amber-50 shadow-[0_0_32px_rgba(245,158,11,0.35)] disabled:cursor-not-allowed disabled:opacity-70 md:w-auto"
                    whileHover={submitting ? undefined : { y: -2, scale: 1.01 }}
                    whileTap={submitting ? undefined : { scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 320, damping: 18 }}
                  >
                    {submitting ? data.form.submitting : data.form.submit}
                    <SendHorizonal className="h-4 w-4" />
                  </motion.button>
                </form>
              )}
            </GlassCard>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-white/15 lg:border-l lg:border-t-0"
          >
            <GlassCard className="h-full rounded-none border-0 bg-black/25 p-5 shadow-none backdrop-blur-md md:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-300">{data.sidebar.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{data.sidebar.description}</p>

              <div className="mt-6 space-y-3">
                <motion.a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block border border-emerald-400/25 bg-emerald-500/10 p-4 backdrop-blur-md transition-colors hover:border-emerald-300/45"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.985 }}
                >
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center border border-emerald-300/35 bg-emerald-500/15 text-emerald-200">
                      <MessageCircle className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-white">{data.sidebar.whatsapp.label}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">{data.sidebar.whatsapp.description}</p>
                      <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-emerald-200">
                        {data.sidebar.whatsapp.cta}
                        <Send className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </p>
                    </div>
                  </div>
                </motion.a>

                <motion.a
                  href={telegramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block border border-sky-400/25 bg-sky-500/10 p-4 backdrop-blur-md transition-colors hover:border-sky-300/45"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.985 }}
                >
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center border border-sky-300/35 bg-sky-500/15 text-sky-200">
                      <Send className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-white">{data.sidebar.telegram.label}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">{data.sidebar.telegram.description}</p>
                      <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-sky-200">
                        {data.sidebar.telegram.cta}
                        <Send className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </p>
                    </div>
                  </div>
                </motion.a>

                <motion.a
                  href={phoneHref}
                  className="group flex items-center gap-3 border border-white/12 bg-white/5 p-4 backdrop-blur-md transition-colors hover:border-amber-300/40"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.985 }}
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center border border-amber-300/35 bg-amber-500/10 text-amber-200">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-300">
                      {data.sidebar.phone.label}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">{footer.phone}</p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.08em] text-amber-200">{data.sidebar.phone.cta}</p>
                  </div>
                </motion.a>

                <motion.a
                  href={emailHref}
                  className="group flex items-center gap-3 border border-white/12 bg-white/5 p-4 backdrop-blur-md transition-colors hover:border-amber-300/40"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.985 }}
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center border border-amber-300/35 bg-amber-500/10 text-amber-200">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-300">
                      {data.sidebar.email.label}
                    </p>
                    <p className="mt-1 truncate text-sm font-semibold text-white">{footer.email}</p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.08em] text-amber-200">{data.sidebar.email.cta}</p>
                  </div>
                </motion.a>
              </div>
            </GlassCard>
          </motion.aside>
        </div>
      </section>
    </main>
  );
}
