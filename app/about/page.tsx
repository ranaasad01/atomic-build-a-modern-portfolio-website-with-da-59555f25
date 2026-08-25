"use client";

import { motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { BRAND } from "@/lib/data";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";
import { Reveal } from "@/components/Reveal";

// ─── Inline mock data ────────────────────────────────────────────────────────

const EXPERIENCES = [
  {
    id: "exp-1",
    period: "2022 – Present",
    role: "Senior Full-Stack Engineer",
    company: "Vercel",
    description:
      "Lead development of Next.js-based internal tooling and customer-facing dashboards. Reduced build times by 40% through edge-caching strategies and incremental static regeneration. Mentored a team of four engineers across two time zones.",
  },
  {
    id: "exp-2",
    period: "2020 – 2022",
    role: "Software Engineer II",
    company: "Stripe",
    description:
      "Built and maintained payment flow components used by millions of merchants globally. Collaborated with design systems team to ship a unified component library in React and TypeScript. Drove accessibility improvements that raised Lighthouse scores from 72 to 98.",
  },
  {
    id: "exp-3",
    period: "2018 – 2020",
    role: "Frontend Engineer",
    company: "Figma",
    description:
      "Contributed to the real-time collaboration engine and plugin API surface. Implemented WebGL-accelerated canvas rendering optimizations that cut frame-drop incidents by 60%. Shipped the first version of the community plugin marketplace.",
  },
  {
    id: "exp-4",
    period: "2016 – 2018",
    role: "Junior Developer",
    company: "Freelance",
    description:
      "Designed and built bespoke websites and web apps for startups and small businesses across the Bay Area. Delivered over 30 projects spanning e-commerce, SaaS MVPs, and marketing sites.",
  },
];

const SKILL_CATEGORIES = [
  {
    id: "languages",
    label: "Languages",
    skills: [
      "TypeScript",
      "JavaScript",
      "Python",
      "Rust",
      "Go",
      "SQL",
      "GraphQL",
    ],
  },
  {
    id: "frameworks",
    label: "Frameworks",
    skills: [
      "Next.js",
      "React",
      "Node.js",
      "Fastify",
      "tRPC",
      "Prisma",
      "Tailwind CSS",
    ],
  },
  {
    id: "tools",
    label: "Tools & Platforms",
    skills: [
      "Vercel",
      "AWS",
      "Docker",
      "Postgres",
      "Redis",
      "Figma",
      "Linear",
      "GitHub Actions",
    ],
  },
];

// ─── SkillBadge ──────────────────────────────────────────────────────────────

const badgeVariant: Variants = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.35, ease: "easeOut" },
  },
};

function SkillBadge({ label }: { label: string }) {
  return (
    <motion.span
      variants={badgeVariant}
      whileHover={{ scale: 1.06, y: -2 }}
      className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm font-medium text-white/80 backdrop-blur-sm transition-colors duration-200 hover:border-[var(--brand-accent)]/40 hover:bg-[var(--brand-accent)]/10 hover:text-[var(--brand-accent)]"
    >
      {label}
    </motion.span>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  const t = useTranslations();

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* ── Hero ── */}
      <Reveal>
        <section className="relative overflow-hidden px-6 pb-24 pt-32 md:px-12 md:pt-40">
          {/* Background glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/4 h-[600px] w-[900px] rounded-full bg-[var(--brand-accent)]/8 blur-[120px]"
          />

          <div className="relative mx-auto max-w-5xl">
            <motion.p
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-accent)]"
            >
              {t("about.eyebrow")}
            </motion.p>

            <motion.h1
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="text-5xl font-bold leading-[1.08] tracking-tight text-white md:text-7xl lg:text-8xl"
            >
              {(t("about.heroLine1") as string).split(" ").map((word, i) => (
                <motion.span
                  key={i}
                  variants={fadeInUp}
                  className="mr-[0.25em] inline-block last:mr-0"
                >
                  {word}
                </motion.span>
              ))}
              <br />
              {(t("about.heroLine2") as string).split(" ").map((word, i) => (
                <motion.span
                  key={i}
                  variants={fadeInUp}
                  className="mr-[0.25em] inline-block text-[var(--brand-accent)] last:mr-0"
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.4 }}
              className="mt-8 max-w-2xl text-lg leading-relaxed text-white/50 md:text-xl"
            >
              {t("about.heroSubtitle")}
            </motion.p>
          </div>
        </section>
      </Reveal>

      {/* ── Bio split ── */}
      <Reveal>
        <section className="px-6 py-24 md:px-12">
          <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-16 md:grid-cols-[1fr_1.6fr]">
            {/* Avatar */}
            <div className="flex justify-center md:justify-start">
              <motion.div
                variants={scaleIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="relative"
              >
                <div className="h-64 w-64 overflow-hidden rounded-2xl border border-white/10 shadow-[0_8px_40px_rgba(0,0,0,0.5)]">
                  <img
                    src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/afa023a4df944770903c282f2d4fd1a0.jpg"
                    alt={`${BRAND.name} portrait`}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.style.display = "none";
                      const parent = target.parentElement;
                      if (parent) {
                        parent.classList.add(
                          "flex",
                          "items-center",
                          "justify-center",
                          "bg-white/5"
                        );
                        const initials = document.createElement("span");
                        initials.textContent = "AR";
                        initials.className =
                          "text-4xl font-bold text-[var(--brand-accent)]";
                        parent.appendChild(initials);
                      }
                    }}
                  />
                </div>
                {/* Accent ring */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-1 -z-10 rounded-2xl bg-gradient-to-br from-[var(--brand-accent)]/30 to-transparent blur-sm"
                />
                {/* Location badge */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-[var(--background)] px-4 py-1.5 text-xs font-medium text-white/60">
                  {BRAND.location}
                </div>
              </motion.div>
            </div>

            {/* Bio text */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
                {t("about.bioHeading")}
              </h2>
              <p className="leading-relaxed text-white/65">
                {t("about.bioPara1")}
              </p>
              <p className="leading-relaxed text-white/65">
                {t("about.bioPara2")}
              </p>
              <p className="leading-relaxed text-white/65">
                {t("about.bioPara3")}
              </p>

              {/* Quick facts */}
              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/8 pt-8 sm:grid-cols-3">
                {[
                  { label: t("about.factYearsLabel"), value: "8+" },
                  { label: t("about.factProjectsLabel"), value: "60+" },
                  { label: t("about.factCoffeeLabel"), value: "∞" },
                ].map((fact) => (
                  <div key={fact.label as string} className="space-y-1">
                    <p className="text-2xl font-bold text-[var(--brand-accent)]">
                      {fact.value}
                    </p>
                    <p className="text-xs text-white/45">{fact.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── Experience timeline ── */}
      <Reveal>
        <section className="px-6 py-24 md:px-12">
          <div className="mx-auto max-w-5xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-accent)]">
              {t("about.expEyebrow")}
            </p>
            <h2 className="mb-16 text-3xl font-bold tracking-tight text-white md:text-4xl">
              {t("about.expHeading")}
            </h2>

            {/* Timeline */}
            <div className="relative">
              {/* Vertical connector */}
              <div
                aria-hidden="true"
                className="absolute left-[7px] top-2 hidden h-[calc(100%-2rem)] w-px bg-gradient-to-b from-[var(--brand-accent)] via-[var(--brand-accent)]/30 to-transparent md:block"
              />

              <div className="space-y-12">
                {EXPERIENCES.map((exp, i) => (
                  <Reveal key={exp.id} delay={i * 0.08}>
                    <div className="relative grid grid-cols-1 gap-4 md:grid-cols-[180px_1fr] md:gap-8">
                      {/* Date + dot */}
                      <div className="flex items-start gap-4 md:flex-col md:gap-2">
                        {/* Dot */}
                        <div className="relative mt-1 hidden md:block">
                          <div className="h-3.5 w-3.5 rounded-full border-2 border-[var(--brand-accent)] bg-[var(--background)]" />
                          <div className="absolute inset-0 rounded-full bg-[var(--brand-accent)]/30 blur-[6px]" />
                        </div>
                        <span className="text-sm font-medium text-white/40 md:pl-6">
                          {exp.period}
                        </span>
                      </div>

                      {/* Content card */}
                      <motion.div
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.2 }}
                        className="rounded-xl border border-white/8 bg-white/3 p-6 shadow-[0_2px_12px_rgba(0,0,0,0.3)] backdrop-blur-sm"
                      >
                        <div className="mb-3 flex flex-wrap items-baseline gap-2">
                          <h3 className="text-lg font-semibold text-white">
                            {exp.role}
                          </h3>
                          <span className="text-sm text-[var(--brand-accent)]">
                            @ {exp.company}
                          </span>
                        </div>
                        <p className="text-sm leading-relaxed text-white/55">
                          {exp.description}
                        </p>
                      </motion.div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── Skills grid ── */}
      <Reveal>
        <section className="px-6 py-24 md:px-12">
          <div className="mx-auto max-w-5xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-accent)]">
              {t("about.skillsEyebrow")}
            </p>
            <h2 className="mb-16 text-3xl font-bold tracking-tight text-white md:text-4xl">
              {t("about.skillsHeading")}
            </h2>

            <div className="space-y-12">
              {SKILL_CATEGORIES.map((cat, catIdx) => (
                <Reveal key={cat.id} delay={catIdx * 0.1}>
                  <div>
                    <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-white/35">
                      {cat.label}
                    </h3>
                    <motion.div
                      variants={staggerContainer}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-60px" }}
                      className="flex flex-wrap gap-2.5"
                    >
                      {cat.skills.map((skill) => (
                        <SkillBadge key={skill} label={skill} />
                      ))}
                    </motion.div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── CTA strip ── */}
      <Reveal>
        <section className="px-6 py-24 md:px-12">
          <div className="mx-auto max-w-5xl">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[var(--brand-accent)]/12 to-transparent p-10 text-center md:p-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--brand-accent)/10_0%,transparent_70%)]"
              />
              <h2 className="relative mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
                {t("about.ctaHeading")}
              </h2>
              <p className="relative mb-8 text-white/55">
                {t("about.ctaSubtitle")}
              </p>
              <motion.a
                href={`mailto:${BRAND.email}`}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-accent)] px-8 py-3.5 text-sm font-semibold text-black shadow-[0_0_24px_var(--brand-accent)/40] transition-shadow duration-300 hover:shadow-[0_0_36px_var(--brand-accent)/60]"
              >
                {t("about.ctaButton")}
              </motion.a>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}