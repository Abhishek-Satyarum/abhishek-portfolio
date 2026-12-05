import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";

const siteUrl = process.env.SITE_URL;

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl || process.env.VERCEL_ENV === "preview") {
    return [];
  }

  const paths = [
    "/",
    "/projects",
    ...projects.map((project) => `/projects/${project.slug}`),
    "/journey",
    "/moments",
    "/contact",
  ];

  return paths.map((pathname) => ({
    url: new URL(pathname, siteUrl).toString(),
  }));
}
