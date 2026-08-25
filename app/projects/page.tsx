"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowRight, ExternalLink, Code2 as Github, Star } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { staggerContainer, fadeInUp, scaleIn } from "@/lib/motion";
import { cn } from "@/lib/utils";

const PROJECTS = [
  {
    id: "1",
    title: "Meridian Design System",
    description:
      "A comprehensive component library and design token system built for scale. Ships with 80+ accessible components, dark mode support, and full Figma integration.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/ab0aa3436c4d464992aabb579a8b69a7.png",
    tags: ["React", "TypeScript", "Storybook", "Figma"],
    category: "Design",
    link: "https://github.com/alexmorrow/meridian",
    featured: true,
    stars: 1240,
  },
  {
    id: "2",
    title: "Pulse Analytics",
    description:
      "Real-time web analytics platform with privacy-first tracking. No cookies, no fingerprinting. Delivers actionable insights through a clean, fast dashboard.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/a4f2efcf66234d5288f09ffc672d463d.png",
    tags: ["Next.js", "PostgreSQL", "Clickhouse", "tRPC"],
    category: "Web",
    link: "https://github.com/alexmorrow/pulse",
    featured: true,
    stars: 892,
  },
  {
    id: "3",
    title: "Folio Mobile",
    description:
      "A personal finance tracker for iOS and Android. Connects to 10,000+ banks via Plaid, visualizes spending patterns, and surfaces savings opportunities automatically.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/4e33a1b2cea14544b799ab7cb4a3bafb.png",
    tags: ["React Native", "Expo", "Plaid API", "Reanimated"],
    category: "Mobile",
    link: "https://github.com/alexmorrow/folio",
    featured: false,
    stars: 543,
  },
  {
    id: "4",
    title: "Codebase CLI",
    description:
      "An open-source developer tool that generates project scaffolding, enforces code conventions, and automates repetitive setup tasks. Used by 3,000+ developers.",
    image: "https://s3-alpha.figma.com/hub/file/6646393552/9f8f2024-1244-4571-bea6-5fe3982a7e79-cover.png",
    tags: ["Node.js", "TypeScript", "Commander.js", "Ink"],
    category: "OSS",
    link: "https://github.com/alexmorrow/codebase-cli",
    featured: false,
    stars: 3100,
  },
  {
    id: "5",
    title: "Terrain Map Explorer",
    description:
      "Interactive 3D terrain visualization built on WebGL and Mapbox. Lets researchers and hikers explore elevation data, plan routes, and export GPX files.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/8b6e0fa30f3b4b3ab6a4b40fad925c66.png",
    tags: ["WebGL", "Mapbox", "Three.js", "TypeScript"],
    category: "Web",
    link: "https://github.com/alexmorrow/terrain",
    featured: false,
    stars: 410,
  },
  {
    id: "6",
    title: "Relay — OSS Sync Engine",
    description:
      "A lightweight, conflict-free data sync engine for offline-first applications. Implements CRDTs under the hood with a simple, ergonomic API surface.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/9fcbb2db95974b278a40862fcfc2011d.jpg",
    tags: ["Rust", "WASM", "CRDTs", "TypeScript"],
    category: "OSS",
    link: "https://github.com/alexmorrow/relay",
    featured: true,
    stars: 2780,
  },
  {
    id: "7",
    title: "Halo UI Kit",
    description:
      "A Figma-native UI kit with 500+ components, auto-layout grids, and a token-driven theming system. Designed for product teams shipping fast.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/a2e0a8c1403648d482f05306e0f2de3d.jpg",
    tags: ["Figma", "Design Tokens", "Auto Layout"],
    category: "Design",
    link: "https://github.com/alexmorrow/halo",
    featured: false,
    stars: 670,
  },
  {
    id: "8",
    title: "Nomad — Travel Companion",
    description:
      "A cross-platform travel app that builds smart itineraries from your wishlist, tracks expenses in local currencies, and works fully offline.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/a2b6e8cd20ea41919079dbe2c75b3b34.jpg",
    tags: ["Flutter", "Dart", "SQLite", "OpenAI"],
    category: "Mobile",
    link: "https://github.com/alexmorrow/nomad",
    featured: false,
    stars: 328,
  },
];

const FILTER_CATEGORIES = [
  "All",
  "Web",
  "Mobile",
  "Design",
  "OSS",
] as const;

type FilterCategory = (typeof FILTER_CATEGORIES)[number];

const CATEGORY_COLORS: Record<string, string> = {
  Web: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  Mobile: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  Design: "bg-pink-500/10 text-pink-400 border-pink-500/20",
  OSS: "bg-amber-500/10 text-amber-400 border-amber-500/20",
};

function TagChip({ tag }: { tag: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs font-medium text-white/60">
      {tag}
    </span>
  );
}

function CategoryBadge({ category }: { category: string }) {
  const colorClass =
    CATEGORY_COLORS[category] ??
    "bg-purple-500/10 text-purple-400 border-purple-500/20";
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        colorClass,
      )}
    >
      {category}
    </span>
  );
}

interface ProjectCardProps {
  project: (typeof PROJECTS)[number];
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const t = useTranslations();
  return (
    <motion.article
      variants={scaleIn}
      custom={index}
      whileHover={{ y: -6, transition: { duration: 0.25, ease: "easeOut" } }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/8 bg-white/4 shadow-[0_1px_2px_rgba(0,0,0,0.2),0_8px_32px_-8px_rgba(0,0,0,0.4)] backdrop-blur-sm transition-shadow duration-300 hover:shadow-[0_4px_24px_-4px_rgba(139,92,246,0.25),0_16px_48px_-12px_rgba(0,0,0,0.5)]"
    >
      {/* Image */}
      <div className="relative h-48 w-full overflow-hidden bg-white/5">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            const target = e.currentTarget;
            target.style.display = "none";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <CategoryBadge category={project.category} />
          {project.featured && (
            <span className="inline-flex items-center gap-1 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-2.5 py-0.5 text-xs font-semibold text-[var(--accent)]">
              <Star className="h-3 w-3" aria-hidden="true" />
              {t("projects.card.featured")}
            </span>
          )}
        </div>
        {project.stars > 0 && (
          <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1 text-xs font-medium text-white/80 backdrop-blur-sm">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" aria-hidden="true" />
            {project.stars >= 1000
              ? `${(project.stars / 1000).toFixed(1)}k`
              : project.stars}
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-base font-semibold leading-snug text-white">
          {project.title}
        </h3>
        <p className="flex-1 text-sm leading-relaxed text-white/55">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <TagChip key={tag} tag={tag} />
          ))}
        </div>

        {/* Footer */}
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t("projects.card.viewOn")} GitHub: ${project.title}`}
            className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            {t("projects.card.viewSource")}
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        )}
      </div>
    </motion.article>
  );
}

export default function ProjectsPage() {
  const t = useTranslations();
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");

  const filtered = useMemo(
    () =>
      activeFilter === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === activeFilter),
    [activeFilter],
  );

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: PROJECTS.length };
    FILTER_CATEGORIES.forEach((cat) => {
      if (cat !== "All") {
        map[cat] = PROJECTS.filter((p) => p.category === cat).length;
      }
    });
    return map;
  }, []);

  return (
    <main className="min-h-screen">
      {/* ── Page Hero ── */}
      <Reveal>
        <section className="relative overflow-hidden px-6 pb-16 pt-28 md:pt-36">
          {/* Ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-72 w-[600px] -translate-x-1/2 rounded-full bg-[var(--accent)]/10 blur-[100px]"
          />
          <div className="relative mx-auto max-w-5xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              <span className="mb-4 inline-flex items-center rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                {t("projects.hero.eyebrow")}
              </span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut", delay: 0.08 }}
              className="mt-4 text-4xl font-bold tracking-tight text-white text-balance md:text-6xl"
            >
              {t("projects.hero.title")}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut", delay: 0.16 }}
              className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/55 text-pretty md:text-lg"
            >
              {t("projects.hero.subtitle")}
            </motion.p>
          </div>
        </section>
      </Reveal>

      {/* ── Filter Pills ── */}
      <Reveal delay={0.05}>
        <section className="px-6 pb-10">
          <div className="mx-auto max-w-5xl">
            <div
              role="group"
              aria-label={t("projects.filter.ariaLabel")}
              className="flex flex-wrap items-center justify-center gap-2"
            >
              {FILTER_CATEGORIES.map((cat) => {
                const isActive = activeFilter === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveFilter(cat)}
                    aria-pressed={isActive}
                    className={cn(
                      "relative rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-black",
                      isActive
                        ? "border-[var(--accent)]/50 bg-[var(--accent)]/15 text-[var(--accent)]"
                        : "border-white/10 bg-white/4 text-white/55 hover:border-white/20 hover:bg-white/8 hover:text-white/80",
                    )}
                  >
                    {cat}
                    <span
                      className={cn(
                        "ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-semibold transition-colors duration-200",
                        isActive
                          ? "bg-[var(--accent)]/20 text-[var(--accent)]"
                          : "bg-white/8 text-white/35",
                      )}
                    >
                      {counts[cat]}
                    </span>
                    {isActive && (
                      <motion.span
                        layoutId="filter-underline"
                        className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-[var(--accent)]"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── Projects Grid ── */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-5xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-24 text-center text-white/40"
            >
              {t("projects.empty")}
            </motion.div>
          )}
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <Reveal>
        <section className="px-6 pb-28">
          <div className="mx-auto max-w-2xl rounded-3xl border border-white/8 bg-white/4 p-10 text-center shadow-[0_1px_2px_rgba(0,0,0,0.2),0_16px_48px_-12px_rgba(0,0,0,0.4)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-[var(--accent)]/5 via-transparent to-transparent"
            />
            <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
              {t("projects.cta.title")}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/55 text-pretty">
              {t("projects.cta.subtitle")}
            </p>
            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-black transition-all duration-200 hover:brightness-110 hover:shadow-[0_0_24px_rgba(139,92,246,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              {t("projects.cta.button")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </Reveal>
    </main>
  );
}