"use client";

import { motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { ArrowRight, Code2 as Github, Star, Zap, Layout, Terminal, Activity, Mail, MapPin } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { BRAND, socialLinks } from "@/lib/data";
import { staggerContainer, fadeInUp, scaleIn } from "@/lib/motion";

const FEATURED_PROJECTS = [
  {
    id: "1",
    title: "Meridian Design System",
    description:
      "A comprehensive component library and design token system built for scale. Powers 12 internal products across a 200-person engineering org.",
    image: "https://s3-alpha.figma.com/hub/file/2387880917543138556/4f605806-959e-4625-8a0c-088db073060b-cover.png",
    tags: ["React", "TypeScript", "Storybook", "Figma"],
    accent: "from-violet-500/20 to-purple-500/10",
  },
  {
    id: "2",
    title: "Pulse Analytics",
    description:
      "Real-time data visualization platform processing 50M+ events per day. Built with a streaming architecture and a custom WebGL rendering layer.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/893d1562552b490f86554e5c147992d4.png",
    tags: ["Next.js", "WebGL", "Kafka", "PostgreSQL"],
    accent: "from-cyan-500/20 to-blue-500/10",
  },
  {
    id: "3",
    title: "Forma CMS",
    description:
      "A headless content management system with a block-based editor, multi-tenant support, and a GraphQL API consumed by 40+ client sites.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/9f14df3d7aa24a8ab90615f728fadb92.jpg",
    tags: ["Node.js", "GraphQL", "React", "Redis"],
    accent: "from-emerald-500/20 to-teal-500/10",
  },
];

const SKILLS = [
  {
    id: "frontend",
    icon: Layout,
    label: "Frontend Engineering",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: "backend",
    icon: Terminal,
    label: "Backend & APIs",
    items: ["Node.js", "GraphQL", "PostgreSQL", "Redis", "Kafka"],
  },
  {
    id: "tooling",
    icon: Zap,
    label: "Tooling & DevOps",
    items: ["Docker", "GitHub Actions", "Vercel", "AWS", "Datadog"],
  },
  {
    id: "craft",
    icon: Activity,
    label: "Craft & Process",
    items: [
      "Design Systems",
      "Accessibility",
      "Performance",
      "Code Review",
      "Mentorship",
    ],
  },
];

const STATS = [
  { id: "exp", value: "8+", label: "Years building for the web" },
  { id: "proj", value: "60+", label: "Projects shipped to production" },
  { id: "oss", value: "12k", label: "GitHub stars across open-source work" },
  { id: "teams", value: "4", label: "Engineering teams led or co-led" },
];

const heroVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const heroChild: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

export default function HomePage() {
  const t = useTranslations();

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section
        id="home"
        className="relative min-h-[92vh] flex items-center overflow-hidden"
      >
        {/* Mesh glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute -top-32 -left-32 h-[600px] w-[600px] rounded-full bg-[var(--brand-primary)]/8 blur-[120px]" />
          <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-violet-500/6 blur-[100px]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_0%,rgba(99,102,241,0.06)_0%,transparent_70%)]" />
        </div>

        <div className="mx-auto w-full max-w-6xl px-6 py-24 md:py-32 lg:py-40">
          <motion.div
            variants={heroVariants}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.div variants={heroChild}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-primary)]/30 bg-[var(--brand-primary)]/10 px-4 py-1.5 text-sm font-medium text-[var(--brand-primary)]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--brand-primary)] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--brand-primary)]" />
                </span>
                {t("hero.badge")}
              </span>
            </motion.div>

            <motion.h1
              variants={heroChild}
              className="mt-6 text-5xl font-bold tracking-tight text-[var(--foreground)] text-balance sm:text-6xl lg:text-7xl"
            >
              {t("hero.headline1")}
              <br />
              <span className="text-[var(--brand-primary)]">
                {t("hero.headline2")}
              </span>
            </motion.h1>

            <motion.p
              variants={heroChild}
              className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted-foreground)] text-pretty"
            >
              {t("hero.subtext")}
            </motion.p>

            <motion.div
              variants={heroChild}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-[var(--brand-primary)] px-6 py-3 text-sm font-semibold text-[var(--brand-primary-foreground)] shadow-[0_1px_2px_rgba(0,0,0,0.08),0_8px_24px_-8px_rgba(99,102,241,0.45)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_1px_2px_rgba(0,0,0,0.08),0_12px_32px_-8px_rgba(99,102,241,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2"
              >
                {t("hero.cta_primary")}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_-4px_rgba(0,0,0,0.12)] transition-all duration-300 hover:border-[var(--brand-primary)]/40 hover:bg-[var(--card)]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {t("hero.cta_secondary")}
              </Link>
            </motion.div>

            <motion.div
              variants={heroChild}
              className="mt-12 flex items-center gap-3 text-sm text-[var(--muted-foreground)]"
            >
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{BRAND.location}</span>
              <span className="mx-1 text-[var(--border)]">·</span>
              <span>{t("hero.availability")}</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────────────── */}
      <Reveal>
        <section
          id="stats"
          className="border-y border-[var(--border)] bg-[var(--card)]"
        >
          <div className="mx-auto max-w-6xl px-6 py-16">
            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="grid grid-cols-2 gap-8 md:grid-cols-4"
            >
              {STATS.map((stat) => (
                <motion.li
                  key={stat.id}
                  variants={fadeInUp}
                  className="flex flex-col gap-1"
                >
                  <span className="text-4xl font-bold tracking-tight text-[var(--foreground)]">
                    {stat.value}
                  </span>
                  <span className="text-sm leading-snug text-[var(--muted-foreground)]">
                    {stat.label}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </section>
      </Reveal>

      {/* ── FEATURED PROJECTS ────────────────────────────────────── */}
      <Reveal>
        <section id="projects" className="py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[var(--brand-primary)]">
                  {t("projects.eyebrow")}
                </p>
                <h2 className="text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
                  {t("projects.heading")}
                </h2>
              </div>
              <Link
                href="/projects"
                className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[var(--brand-primary)] transition-colors hover:text-[var(--brand-primary)]/80"
              >
                {t("projects.view_all")}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="grid gap-6 md:grid-cols-3"
            >
              {FEATURED_PROJECTS.map((project) => (
                <motion.article
                  key={project.id}
                  variants={scaleIn}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.12)] transition-shadow duration-300 hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_16px_40px_-12px_rgba(0,0,0,0.2)]"
                >
                  {/* Image */}
                  <div
                    className={`relative h-48 overflow-hidden bg-gradient-to-br ${project.accent}`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display =
                          "none";
                      }}
                    />
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col gap-3 p-6">
                    <h3 className="text-lg font-semibold text-[var(--foreground)]">
                      {project.title}
                    </h3>
                    <p className="flex-1 text-sm leading-relaxed text-[var(--muted-foreground)]">
                      {project.description}
                    </p>
                    <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-[var(--border)] bg-[var(--background)] px-2.5 py-0.5 text-xs font-medium text-[var(--muted-foreground)]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* ── SKILLS ───────────────────────────────────────────────── */}
      <Reveal>
        <section
          id="about"
          className="bg-[var(--card)] py-24 md:py-32 border-y border-[var(--border)]"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 lg:items-center">
              {/* Left: copy */}
              <div>
                <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[var(--brand-primary)]">
                  {t("skills.eyebrow")}
                </p>
                <h2 className="mb-5 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl text-balance">
                  {t("skills.heading")}
                </h2>
                <p className="mb-8 text-base leading-relaxed text-[var(--muted-foreground)] text-pretty">
                  {t("skills.body")}
                </p>
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-primary)] transition-colors hover:text-[var(--brand-primary)]/80"
                >
                  {t("skills.cta")}
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              {/* Right: skill grid */}
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2"
              >
                {SKILLS.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={skill.id}
                      variants={fadeInUp}
                      className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_-4px_rgba(0,0,0,0.08)]"
                    >
                      <div className="mb-3 flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--brand-primary)]/10">
                          <Icon
                            className="h-5 w-5 text-[var(--brand-primary)]"
                            aria-hidden="true"
                          />
                        </span>
                        <h3 className="text-sm font-semibold text-[var(--foreground)]">
                          {skill.label}
                        </h3>
                      </div>
                      <ul className="flex flex-wrap gap-1.5">
                        {skill.items.map((item) => (
                          <li
                            key={item}
                            className="rounded-full bg-[var(--card)] px-2.5 py-0.5 text-xs text-[var(--muted-foreforeground)] border border-[var(--border)] text-[var(--muted-foreground)]"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── OPEN SOURCE / SOCIAL PROOF ───────────────────────────── */}
      <Reveal>
        <section className="py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-14 text-center">
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[var(--brand-primary)]">
                {t("social.eyebrow")}
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
                {t("social.heading")}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[var(--muted-foreground)] text-pretty">
                {t("social.subtext")}
              </p>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {socialLinks.map((link, i) => (
                <motion.a
                  key={link.platform}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={fadeInUp}
                  whileHover={{ y: -3, transition: { duration: 0.18 } }}
                  className="group flex flex-col gap-3 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_-4px_rgba(0,0,0,0.08)] transition-all duration-300 hover:border-[var(--brand-primary)]/30 hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-8px_rgba(0,0,0,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
                  aria-label={`${link.platform} — ${link.handle}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[var(--foreground)]">
                      {link.platform}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-[var(--muted-foreground)] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[var(--brand-primary)]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                    {link.description}
                  </p>
                  <span className="mt-auto text-xs font-medium text-[var(--brand-primary)]/80">
                    {link.handle}
                  </span>
                </motion.a>
              ))}
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <Reveal>
        <section
          id="contact"
          className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--card)] py-24 md:py-32"
        >
          {/* Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
          >
            <div className="absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--brand-primary)]/10 blur-[100px]" />
          </div>

          <div className="mx-auto max-w-3xl px-6 text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--brand-primary)]/30 bg-[var(--brand-primary)]/10 px-4 py-1.5 text-sm font-medium text-[var(--brand-primary)]">
              <Star className="h-3.5 w-3.5" aria-hidden="true" />
              {t("cta.badge")}
            </span>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-[var(--foreground)] text-balance sm:text-5xl">
              {t("cta.heading")}
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-[var(--muted-foreground)] text-pretty">
              {t("cta.subtext")}
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-[var(--brand-primary)] px-7 py-3.5 text-sm font-semibold text-[var(--brand-primary-foreground)] shadow-[0_1px_2px_rgba(0,0,0,0.08),0_8px_24px_-8px_rgba(99,102,241,0.45)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_1px_2px_rgba(0,0,0,0.08),0_12px_32px_-8px_rgba(99,102,241,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2"
              >
                {t("cta.primary")}
                <Mail className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={`https://github.com/${BRAND.alias}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] px-7 py-3.5 text-sm font-semibold text-[var(--foreground)] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_-4px_rgba(0,0,0,0.12)] transition-all duration-300 hover:border-[var(--brand-primary)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] focus-visible:ring-offset-2"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                {t("cta.secondary")}
              </a>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}