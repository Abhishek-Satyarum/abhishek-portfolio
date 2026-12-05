import type { MetadataRoute } from "next";

const siteUrl = process.env.SITE_URL;
const isVercelPreview = process.env.VERCEL_ENV === "preview";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: isVercelPreview ? undefined : "/",
      disallow: isVercelPreview ? "/" : undefined,
    },
    sitemap:
      siteUrl && !isVercelPreview
        ? new URL("/sitemap.xml", siteUrl).toString()
        : undefined,
  };
}
