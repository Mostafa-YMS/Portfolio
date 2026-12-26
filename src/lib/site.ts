import { profile } from "@/content";

const fallbackUrl = "http://localhost:3000";
const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

if (process.env.NODE_ENV === "production" && !configuredUrl) {
  console.warn(
    "[site] NEXT_PUBLIC_SITE_URL is not set. Falling back to localhost for metadata URLs.",
  );
}

export const siteConfig = {
  name: profile.displayName,
  title: `${profile.displayName} — Software Engineer | React, Next.js & AI`,
  description:
    "Software Engineer building modern web and AI products with React, Next.js, and TypeScript, with a focus on production interfaces and complex frontend workflows.",
  locale: "en_US",
  language: "en",
} as const;

export const siteUrl = new URL(configuredUrl || fallbackUrl);
