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
import { SHOW_NON_EMAIL_CONTACTS } from "@/src/lib/contactChannels";

type FieldOption = { value: string; label: string; description?: string };
type RequestMode = "delivery" | "buy" | "";

type ContactData = {
  eyebrow: string;
  title: string;
  subtitle: string;
  form: {
    requestMode: { label: string; options: FieldOption[] };
    inquiryType: { label: string; placeholder: string; options: FieldOption[] };
    commodity: { label: string; placeholder: string; options: FieldOption[] };
    volume: { label: string; placeholder: string };
    cargoDescription: { label: string; placeholder: string };
    serviceType: { label: string; placeholder: string; options: FieldOption[] };
    shipFrom: { label: string; placeholder: string };
    shipFromHandled: string;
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
    whatsapp: { label: string; description: string; cta: string; href: string; template: string };
    telegram: { label: string; description: string; cta: string; href: string };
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
  "w-full border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-[border-color,box-shadow,background-color] duration-300 placeholder:text-slate-400 focus:border-amber-600/55 focus:bg-amber-50/40 focus:shadow-[0_0_0_1px_rgba(217,119,6,0.22),0_0_18px_rgba(245,158,11,0.1)]";

const labelClassName = "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500";

function toTelHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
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

  const [requestMode, setRequestMode] = useState<RequestMode>("");
  const [inquiryType, setInquiryType] = useState("");
  const [commodity, setCommodity] = useState("");
  const [volume, setVolume] = useState("");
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

  useEffect(() => {
    if (requestMode === "buy") {
      setServiceType("trade");
      return;
    }
    if (requestMode === "delivery") {
      setServiceType("logistics");
    }
  }, [requestMode]);

  const phoneHref = toTelHref(footer.phone);
  const emailHref = `mailto:${footer.email}`;

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const needsDeliveryFields = requestMode === "delivery";
    const needsBuyFields = requestMode === "buy";

    const deliveryValid =
      needsDeliveryFields && cargoDescription.trim() && shipFrom.trim() && shipTo.trim();
    const buyValid = needsBuyFields && commodity && shipTo.trim();

    if (!requestMode || (!deliveryValid && !buyValid)) {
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
        <div className="pointer-events-none absolute inset-x-0 top-10 -z-10 h-72 bg-[radial-gradient(circle_at_20%_20%,rgba(245,158,11,0.12),transparent_45%),radial-gradient(circle_at_85%_0%,rgba(59,130,246,0.08),transparent_40%)]" />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 flex flex-col gap-4 px-5 md:mb-8 md:flex-row md:items-end md:justify-between md:px-7"
        >
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-700">{data.eyebrow}</p>
            <h1 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">
              {data.title}
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 md:text-base">{data.subtitle}</p>
          </div>

          <Link
            href={`/${locale}`}
            className="inline-flex w-fit items-center gap-2 border border-slate-200 bg-white px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-700 shadow-sm transition-colors hover:border-amber-600/40 hover:text-amber-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {data.backHome}
          </Link>
        </motion.div>

        <div className="grid gap-0 border border-slate-200 lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,0.7fr)]">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <GlassCard className="h-full rounded-none border-0 bg-white p-5 shadow-none md:p-7">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  className="flex min-h-[420px] flex-col items-start justify-center"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center border border-amber-600/40 bg-amber-500/12 text-amber-700">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 text-2xl font-bold text-slate-900">{data.form.successTitle}</h2>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">{data.form.successBody}</p>
                </motion.div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-4" noValidate>
                  <FieldShell>
                    <p className={labelClassName}>{data.form.requestMode.label}</p>
                    <div className="grid gap-3 md:grid-cols-2">
                      {data.form.requestMode.options.map((option) => {
                        const selected = requestMode === option.value;
                        return (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => {
                              setRequestMode(option.value as RequestMode);
                              setError("");
                            }}
                            className={`border px-4 py-3 text-left transition-colors ${
                              selected
                                ? "border-amber-600/50 bg-amber-500/12 shadow-[0_0_0_1px_rgba(217,119,6,0.18)]"
                                : "border-slate-200 bg-slate-50 hover:border-slate-300"
                            }`}
                          >
                            <p className="text-sm font-semibold text-slate-900">{option.label}</p>
                            {option.description ? (
                              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{option.description}</p>
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                  </FieldShell>

                  {requestMode ? (
                    <>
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
                          <option value="" className="bg-white text-slate-900">
                            {data.form.inquiryType.placeholder}
                          </option>
                          {data.form.inquiryType.options.map((option) => (
                            <option key={option.value} value={option.value} className="bg-white text-slate-900">
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </FieldShell>

                      {requestMode === "buy" ? (
                        <div className="grid gap-4 md:grid-cols-2">
                          <FieldShell>
                            <label className={labelClassName} htmlFor="commodity">
                              {data.form.commodity.label}
                            </label>
                            <select
                              id="commodity"
                              required
                              value={commodity}
                              onChange={(event) => setCommodity(event.target.value)}
                              className={`${fieldClassName} appearance-none`}
                            >
                              <option value="" className="bg-white text-slate-900">
                                {data.form.commodity.placeholder}
                              </option>
                              {data.form.commodity.options.map((option) => (
                                <option key={option.value} value={option.value} className="bg-white text-slate-900">
                                  {option.label}
                                </option>
                              ))}
                            </select>
                          </FieldShell>
                          <FieldShell>
                            <label className={labelClassName} htmlFor="volume">
                              {data.form.volume.label}
                            </label>
                            <input
                              id="volume"
                              type="text"
                              value={volume}
                              onChange={(event) => setVolume(event.target.value)}
                              placeholder={data.form.volume.placeholder}
                              className={fieldClassName}
                            />
                          </FieldShell>
                        </div>
                      ) : (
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
                      )}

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
                          <option value="" className="bg-white text-slate-900">
                            {data.form.serviceType.placeholder}
                          </option>
                          {serviceOptions.map((option) => (
                            <option key={option.value} value={option.value} className="bg-white text-slate-900">
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </FieldShell>

                      <div className="grid gap-4 md:grid-cols-2">
                        {requestMode === "delivery" ? (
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
                        ) : (
                          <FieldShell>
                            <p className={labelClassName}>{data.form.shipFrom.label.replace("*", "")}</p>
                            <div className="border border-dashed border-amber-600/30 bg-amber-500/10 px-3.5 py-2.5 text-sm leading-relaxed text-amber-900">
                              {data.form.shipFromHandled}
                            </div>
                          </FieldShell>
                        )}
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

                      {SHOW_NON_EMAIL_CONTACTS ? (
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
                              <option value="" className="bg-white text-slate-900">
                                {data.form.otherContact.placeholder}
                              </option>
                              {data.form.otherContact.options.map((option) => (
                                <option key={option.value} value={option.value} className="bg-white text-slate-900">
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
                      ) : null}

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

                      {error ? <p className="text-sm text-amber-700">{error}</p> : null}

                      <motion.button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex w-full items-center justify-center gap-2 border border-amber-600/55 bg-amber-500 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-[0_8px_24px_rgba(245,158,11,0.28)] disabled:cursor-not-allowed disabled:opacity-70 md:w-auto"
                        whileHover={submitting ? undefined : { y: -2, scale: 1.01 }}
                        whileTap={submitting ? undefined : { scale: 0.98 }}
                        transition={{ type: "spring", stiffness: 320, damping: 18 }}
                      >
                        {submitting ? data.form.submitting : data.form.submit}
                        <SendHorizonal className="h-4 w-4" />
                      </motion.button>
                    </>
                  ) : null}
                </form>
              )}
            </GlassCard>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-slate-200 lg:border-l lg:border-t-0"
          >
            <GlassCard className="h-full rounded-none border-0 bg-slate-50 p-5 shadow-none md:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-700">{data.sidebar.title}</p>
              {SHOW_NON_EMAIL_CONTACTS ? (
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{data.sidebar.description}</p>
              ) : null}

              <div className="mt-6 space-y-3">
                {SHOW_NON_EMAIL_CONTACTS ? (
                <>
                <motion.a
                  href={data.sidebar.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block border border-emerald-600/25 bg-emerald-500/10 p-4 transition-colors hover:border-emerald-600/45"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.985 }}
                >
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center border border-emerald-600/30 bg-emerald-500/15 text-emerald-700">
                      <MessageCircle className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-slate-900">{data.sidebar.whatsapp.label}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{data.sidebar.whatsapp.description}</p>
                      <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-emerald-700">
                        {data.sidebar.whatsapp.cta}
                        <Send className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </p>
                    </div>
                  </div>
                </motion.a>

                <motion.a
                  href={data.sidebar.telegram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block border border-sky-600/25 bg-sky-500/10 p-4 transition-colors hover:border-sky-600/45"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.985 }}
                >
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center border border-sky-600/30 bg-sky-500/15 text-sky-700">
                      <Send className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-slate-900">{data.sidebar.telegram.label}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{data.sidebar.telegram.description}</p>
                      <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-sky-700">
                        {data.sidebar.telegram.cta}
                        <Send className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </p>
                    </div>
                  </div>
                </motion.a>

                <motion.a
                  href={phoneHref}
                  className="group flex items-center gap-3 border border-slate-200 bg-white p-4 transition-colors hover:border-amber-600/40"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.985 }}
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center border border-amber-600/30 bg-amber-500/10 text-amber-700">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500">
                      {data.sidebar.phone.label}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">{footer.phone}</p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.08em] text-amber-700">{data.sidebar.phone.cta}</p>
                  </div>
                </motion.a>
                </>
                ) : null}

                <motion.a
                  href={emailHref}
                  className="group flex items-center gap-3 border border-slate-200 bg-white p-4 transition-colors hover:border-amber-600/40"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.985 }}
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center border border-amber-600/30 bg-amber-500/10 text-amber-700">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500">
                      {data.sidebar.email.label}
                    </p>
                    <p className="mt-1 truncate text-sm font-semibold text-slate-900">{footer.email}</p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.08em] text-amber-700">{data.sidebar.email.cta}</p>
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
