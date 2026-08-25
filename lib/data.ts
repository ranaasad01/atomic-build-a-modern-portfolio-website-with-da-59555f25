export interface NavLink {
  label: string;
  href: string;
  key: string;
}

export interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  category: string[];
  link?: string;
  featured?: boolean;
}

export interface SocialLink {
  platform: string;
  url: string;
  handle: string;
  href?: string;
  description?: string;
  alias?: string;
}

export interface Experience {
  period: string;
  role: string;
  company: string;
  description: string;
}

export const BRAND = {
  name: "Alex Rivera",
  tagline: "Full-Stack Developer",
  email: "hello@alexmorrow.dev",
  location: "San Francisco, CA",
  alias: "alexmorrow",
} as const;

export const navLinks: NavLink[] = [
  { label: "Home", href: "/", key: "home" },
  { label: "Projects", href: "/projects", key: "projects" },
  { label: "About", href: "/about", key: "about" },
  { label: "Contact", href: "/contact", key: "contact" },
];

export const socialLinks: SocialLink[] = [
  {
    platform: "GitHub",
    url: "https://github.com/alexmorrow",
    handle: "alexmorrow",
    href: "https://github.com/alexmorrow",
    description: "Check out my open-source work and contributions",
  },
  {
    platform: "LinkedIn",
    url: "https://linkedin.com/in/alexmorrow",
    handle: "alexmorrow",
    href: "https://linkedin.com/in/alexmorrow",
    description: "Connect with me professionally",
  },
  {
    platform: "Twitter",
    url: "https://twitter.com/alexmorrow",
    handle: "@alexmorrow",
    href: "https://twitter.com/alexmorrow",
    description: "Follow me for dev thoughts and updates",
  },
  {
    platform: "Dribbble",
    url: "https://dribbble.com/alexmorrow",
    handle: "alexmorrow",
    href: "https://dribbble.com/alexmorrow",
    description: "See my design work and visual explorations",
  },
];
