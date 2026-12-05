import type { Metadata } from "next";

type PageMetadataOptions = {
  title: string;
  description: string;
  pathname: string;
  type?: "website" | "article";
};

const siteUrl = process.env.SITE_URL;
const siteName = "Abhishek Satyarum";

export function createPageMetadata({
  title,
  description,
  pathname,
  type = "website",
}: PageMetadataOptions): Metadata {
  const canonicalUrl = siteUrl
    ? new URL(pathname, siteUrl).toString()
    : undefined;
  const brandedTitle = `${title} | ${siteName}`;

  return {
    title,
    description,
    alternates: canonicalUrl ? { canonical: canonicalUrl } : undefined,
    openGraph: {
      title: brandedTitle,
      description,
      type,
      url: canonicalUrl,
    },
    twitter: {
      card: "summary",
      title: brandedTitle,
      description,
    },
  };
}
