"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { navLinks, BRAND, socialLinks } from "@/lib/data";
import { Code2 as Github, Briefcase as Linkedin, MessageCircle as Twitter, Heart } from 'lucide-react';
import { staggerContainer, fadeInUp } from "@/lib/motion";

const socialIcons: Record<string, React.ReactNode> = {
  GitHub: <Github className="h-4 w-4" />,
  LinkedIn: <Linkedin className="h-4 w-4" />,
  Twitter: <Twitter className="h-4 w-4" />,
};

export default function Footer() {
  const t = useTranslations();
  const pathname = usePathname();
  const navT = t.raw("nav") as Record<string, string>;

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#") && pathname === "/") {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const getLinkHref = (href: string) => {
    if (href.startsWith("#")) {
      return pathname === "/" ? href : "/" + href;
    }
    return href;
  };

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--card)]/30">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12"
        >
          {/* Brand column */}
          <motion.div variants={fadeInUp} className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 group mb-4 w-fit">
              <span className="w-8 h-8 rounded-lg bg-[var(--primary)] flex items-center justify-center text-white font-bold text-sm transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.5)]">
                AR
              </span>
              <span className="font-semibold text-[var(--foreground)] tracking-tight">
                {BRAND.name}
              </span>
            </Link>
            <p className="text-[var(--muted-foreground)] text-sm leading-relaxed max-w-xs">
              {t("footer.tagline")}
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.slice(0, 3).map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.platform}
                  className="w-9 h-9 rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--muted-foreground)] hover:text-[var(--primary)] hover:border-[var(--primary)]/40 transition-all duration-200 hover:bg-[var(--primary)]/5"
                >
                  {socialIcons[social.platform]}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Nav links */}
          <motion.div variants={fadeInUp}>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted-foreground)] mb-5">
              {t("footer.navigation")}
            </p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.key}>
                  <Link
                    href={getLinkHref(link.href)}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors duration-200"
                  >
                    {navT[link.key] ?? link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact column */}
          <motion.div variants={fadeInUp}>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted-foreground)] mb-5">
              {t("footer.contact")}
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors duration-200"
                >
                  {BRAND.email}
                </a>
              </li>
              <li>
                <span className="text-sm text-[var(--muted-foreground)]">
                  {BRAND.location}
                </span>
              </li>
              <li className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[var(--primary)] hover:text-[var(--accent)] transition-colors duration-200"
                >
                  {t("footer.cta")}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-xs text-[var(--muted-foreground)]">
            {t("footer.copyright", { name: BRAND.name })}
          </p>
          <p className="text-xs text-[var(--muted-foreground)] flex items-center gap-1">
            {t("footer.madeWith")}
            <Heart className="h-3 w-3 text-[var(--primary)] fill-[var(--primary)]" aria-hidden="true" />
            {t("footer.madeWithSuffix")}
          </p>
        </motion.div>
      </div>
    </footer>
  );
}