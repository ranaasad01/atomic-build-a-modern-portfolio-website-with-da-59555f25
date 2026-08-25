"use client";

import { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Mail, MapPin, Clock, Code2 as Github, Briefcase as Linkedin, MessageCircle as Twitter, ArrowRight, CheckCircle, AlertCircle } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { BRAND, socialLinks } from "@/lib/data";
import { staggerContainer, fadeInUp } from "@/lib/motion";
import { useTranslations } from "next-intl";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const fieldVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const successVariants: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const PLATFORM_ICONS: Record<string, React.ReactNode> = {
  GitHub: <Github className="h-5 w-5" aria-hidden="true" />,
  LinkedIn: <Linkedin className="h-5 w-5" aria-hidden="true" />,
  Twitter: <Twitter className="h-5 w-5" aria-hidden="true" />,
  Dribbble: (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm6.605 4.61a8.502 8.502 0 0 1 1.93 5.314c-.281-.054-3.101-.629-5.943-.271-.065-.141-.12-.293-.184-.445a25.416 25.416 0 0 0-.564-1.236c3.145-1.28 4.577-3.124 4.761-3.362zM12 3.475c2.17 0 4.154.813 5.662 2.148-.152.216-1.443 1.941-4.48 3.08-1.399-2.57-2.95-4.675-3.189-5A8.687 8.687 0 0 1 12 3.475zm-3.633.803a53.896 53.896 0 0 1 3.167 4.935c-3.992 1.063-7.517 1.04-7.896 1.04a8.581 8.581 0 0 1 4.729-5.975zM3.453 12.01v-.26c.37.01 4.512.065 8.775-1.215.25.477.477.965.694 1.453-.109.033-.228.065-.336.098-4.404 1.42-6.747 5.303-6.942 5.629a8.522 8.522 0 0 1-2.19-5.705zM12 20.547a8.482 8.482 0 0 1-5.239-1.8c.152-.315 1.888-3.656 6.703-5.337.022-.01.033-.01.054-.022a35.318 35.318 0 0 1 1.823 6.475 8.4 8.4 0 0 1-3.341.684zm4.761-1.465c-.086-.52-.542-3.015-1.659-6.084 2.679-.423 5.022.271 5.314.369a8.468 8.468 0 0 1-3.655 5.715z" />
    </svg>
  ),
};

function validateForm(data: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = "Name is required";
  else if (data.name.trim().length < 2) errors.name = "Name must be at least 2 characters";
  if (!data.email.trim()) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "Please enter a valid email";
  if (!data.subject.trim()) errors.subject = "Subject is required";
  else if (data.subject.trim().length < 4) errors.subject = "Subject must be at least 4 characters";
  if (!data.message.trim()) errors.message = "Message is required";
  else if (data.message.trim().length < 20) errors.message = "Message must be at least 20 characters";
  return errors;
}

export default function ContactPage() {
  const t = useTranslations();

  const [form, setForm] = useState<FormState>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const newErrors = validateForm({ ...form, [name]: value });
      setErrors((prev) => ({ ...prev, [name]: newErrors[name as keyof FormErrors] }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const newErrors = validateForm(form);
    setErrors((prev) => ({ ...prev, [name]: newErrors[name as keyof FormErrors] }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const allTouched = { name: true, email: true, subject: true, message: true };
    setTouched(allTouched);
    const newErrors = validateForm(form);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1400));
    setSubmitting(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({ name: "", email: "", subject: "", message: "" });
    setErrors({});
    setTouched({});
    setSubmitted(false);
  };

  const inputBase =
    "w-full rounded-xl border bg-white/5 px-4 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none transition-all duration-200 focus:ring-2 focus:ring-[var(--brand-accent)] focus:border-[var(--brand-accent)] border-white/10";
  const inputError = "border-red-500/60 focus:ring-red-500/40 focus:border-red-500/60";

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* Hero */}
      <Reveal>
        <section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-20">
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-0 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[var(--brand-accent)]/10 blur-[120px]" />
          </div>
          <div className="mx-auto max-w-4xl px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--brand-accent)]/30 bg-[var(--brand-accent)]/10 px-4 py-1.5 text-xs font-medium text-[var(--brand-accent)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--brand-accent)] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--brand-accent)]" />
              </span>
              {t("contact.hero.badge")}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut", delay: 0.08 }}
              className="text-balance text-5xl font-bold tracking-tight md:text-6xl lg:text-7xl"
            >
              {t("contact.hero.headline.before")}{" "}
              <span className="bg-gradient-to-r from-[var(--brand-accent)] to-purple-400 bg-clip-text text-transparent">
                {t("contact.hero.headline.accent")}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.18 }}
              className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-[var(--muted-foreground)] md:text-lg"
            >
              {t("contact.hero.subheadline")}
            </motion.p>
          </div>
        </section>
      </Reveal>

      {/* Two-column: form + info */}
      <section className="mx-auto max-w-6xl px-6 pb-24 md:pb-32">
        <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-14">
          {/* Contact Form */}
          <Reveal>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 shadow-[0_1px_2px_rgba(0,0,0,0.12),0_12px_40px_-12px_rgba(0,0,0,0.4)] md:p-10">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    variants={successVariants}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col items-center justify-center py-16 text-center"
                  >
                    <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--brand-accent)]/15">
                      <CheckCircle className="h-8 w-8 text-[var(--brand-accent)]" aria-hidden="true" />
                    </div>
                    <h2 className="mb-2 text-2xl font-bold tracking-tight">{t("contact.form.success.title")}</h2>
                    <p className="mb-8 max-w-sm text-sm leading-relaxed text-[var(--muted-foreground)]">
                      {t("contact.form.success.body")}
                    </p>
                    <button
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 rounded-xl bg-[var(--brand-accent)] px-6 py-2.5 text-sm font-semibold text-black transition-all duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
                    >
                      {t("contact.form.success.cta")}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    onSubmit={handleSubmit}
                    noValidate
                  >
                    <motion.h2 variants={fadeInUp} className="mb-1 text-xl font-bold tracking-tight">
                      {t("contact.form.title")}
                    </motion.h2>
                    <motion.p variants={fadeInUp} className="mb-8 text-sm text-[var(--muted-foreground)]">
                      {t("contact.form.subtitle")}
                    </motion.p>

                    {/* Name + Email row */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <motion.div variants={fieldVariants}>
                        <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-[var(--muted-foreground)]">
                          {t("contact.form.nameLabel")} <span className="text-red-400" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={form.name}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder={t("contact.form.namePlaceholder")}
                          aria-invalid={!!errors.name}
                          aria-describedby={errors.name ? "name-error" : undefined}
                          className={`${inputBase} ${errors.name ? inputError : ""}`}
                        />
                        {errors.name && (
                          <p id="name-error" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                            <AlertCircle className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
                            {errors.name}
                          </p>
                        )}
                      </motion.div>

                      <motion.div variants={fieldVariants}>
                        <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-[var(--muted-foreground)]">
                          {t("contact.form.emailLabel")} <span className="text-red-400" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder={t("contact.form.emailPlaceholder")}
                          aria-invalid={!!errors.email}
                          aria-describedby={errors.email ? "email-error" : undefined}
                          className={`${inputBase} ${errors.email ? inputError : ""}`}
                        />
                        {errors.email && (
                          <p id="email-error" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                            <AlertCircle className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
                            {errors.email}
                          </p>
                        )}
                      </motion.div>
                    </div>

                    {/* Subject */}
                    <motion.div variants={fieldVariants} className="mt-4">
                      <label htmlFor="subject" className="mb-1.5 block text-xs font-medium text-[var(--muted-foreground)]">
                        {t("contact.form.subjectLabel")} <span className="text-red-400" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        value={form.subject}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder={t("contact.form.subjectPlaceholder")}
                        aria-invalid={!!errors.subject}
                        aria-describedby={errors.subject ? "subject-error" : undefined}
                        className={`${inputBase} ${errors.subject ? inputError : ""}`}
                      />
                      {errors.subject && (
                        <p id="subject-error" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                          <AlertCircle className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
                          {errors.subject}
                        </p>
                      )}
                    </motion.div>

                    {/* Message */}
                    <motion.div variants={fieldVariants} className="mt-4">
                      <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-[var(--muted-foreground)]">
                        {t("contact.form.messageLabel")} <span className="text-red-400" aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder={t("contact.form.messagePlaceholder")}
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? "message-error" : undefined}
                        className={`${inputBase} resize-none ${errors.message ? inputError : ""}`}
                      />
                      {errors.message && (
                        <p id="message-error" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                          <AlertCircle className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
                          {errors.message}
                        </p>
                      )}
                    </motion.div>

                    {/* Submit */}
                    <motion.div variants={fieldVariants} className="mt-6">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--brand-accent)] px-6 py-3 text-sm font-semibold text-black transition-all duration-200 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
                      >
                        {submitting ? (
                          <>
                            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                            </svg>
                            {t("contact.form.submitting")}
                          </>
                        ) : (
                          <>
                            {t("contact.form.submit")}
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </motion.div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          {/* Right column: info cards + social */}
          <div className="flex flex-col gap-6">
            {/* Info cards */}
            <Reveal delay={0.05}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.08),0_8px_24px_-8px_rgba(0,0,0,0.3)]">
                <h2 className="mb-5 text-sm font-semibold uppercase tracking-widest text-[var(--muted-foreground)]">
                  {t("contact.info.title")}
                </h2>
                <ul className="space-y-5">
                  <li className="flex items-start gap-4">
                    <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-[var(--brand-accent)]/10 text-[var(--brand-accent)]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-[var(--muted-foreground)]">{t("contact.info.emailLabel")}</p>
                      <a
                        href={`mailto:${BRAND.email}`}
                        className="mt-0.5 block text-sm font-medium text-[var(--foreground)] transition-colors hover:text-[var(--brand-accent)] focus-visible:outline-none focus-visible:underline"
                      >
                        {BRAND.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-[var(--brand-accent)]/10 text-[var(--brand-accent)]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-[var(--muted-foreground)]">{t("contact.info.locationLabel")}</p>
                      <p className="mt-0.5 text-sm font-medium text-[var(--foreground)]">{BRAND.location}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-[var(--brand-accent)]/10 text-[var(--brand-accent)]">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-[var(--muted-foreground)]">{t("contact.info.responseLabel")}</p>
                      <p className="mt-0.5 text-sm font-medium text-[var(--foreground)]">{t("contact.info.responseValue")}</p>
                    </div>
                  </li>
                </ul>
              </div>
            </Reveal>

            {/* Social links */}
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.08),0_8px_24px_-8px_rgba(0,0,0,0.3)]">
                <h2 className="mb-5 text-sm font-semibold uppercase tracking-widest text-[var(--muted-foreground)]">
                  {t("contact.social.title")}
                </h2>
                <ul className="space-y-3">
                  {socialLinks.map((link) => (
                    <li key={link.platform}>
                      <motion.a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${link.platform} — ${link.handle}`}
                        whileHover={{ x: 4 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="group flex items-center gap-3 rounded-xl border border-transparent p-2.5 transition-all duration-200 hover:border-white/10 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]"
                      >
                        <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-white/5 text-[var(--muted-foreground)] transition-colors group-hover:text-[var(--brand-accent)]">
                          {PLATFORM_ICONS[link.platform] ?? null}
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[var(--foreground)]">{link.platform}</p>
                          <p className="truncate text-xs text-[var(--muted-foreground)]">{link.handle}</p>
                        </div>
                        <ArrowRight className="ml-auto h-3.5 w-3.5 flex-shrink-0 text-[var(--muted-foreground)] opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Availability note */}
            <Reveal delay={0.15}>
              <div className="rounded-2xl border border-[var(--brand-accent)]/20 bg-[var(--brand-accent)]/5 p-5">
                <p className="text-sm leading-relaxed text-[var(--foreground)]">
                  <span className="font-semibold text-[var(--brand-accent)]">{t("contact.availability.label")}</span>{" "}
                  {t("contact.availability.body")}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Footer band */}
      <Reveal>
        <div className="border-t border-white/8 py-8">
          <div className="mx-auto max-w-6xl px-6 text-center">
            <p className="text-xs text-[var(--muted-foreground)]">
              {t("contact.footerBand.text", { name: BRAND.name })}
            </p>
          </div>
        </div>
      </Reveal>
    </main>
  );
}