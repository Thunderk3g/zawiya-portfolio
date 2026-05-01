export const siteConfig = {
  name: "Zawiya",
  description: "Cybersecurity expert — engineered, written, tested.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  author: "Zawiya",
  social: {
    github: "https://github.com/zawiya",
    linkedin: "https://www.linkedin.com/in/zawiya",
    email: "hello@zawiya.dev",
  },
} as const;

export type SiteConfig = typeof siteConfig;
