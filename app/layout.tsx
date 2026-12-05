import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import "./globals.css";

const siteUrl = process.env.SITE_URL;
const isVercelPreview = process.env.VERCEL_ENV === "preview";
const description =
  "Portfolio of Abhishek Satyarum — AI & Data Science student building practical AI, GenAI and full-stack solutions.";

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: "Abhishek Satyarum | AI & Data Science",
    template: "%s | Abhishek Satyarum",
  },
  description,
  alternates: siteUrl
    ? { canonical: new URL("/", siteUrl).toString() }
    : undefined,
  openGraph: {
    title: "Abhishek Satyarum | AI & Data Science",
    description,
    siteName: "Abhishek Satyarum",
    locale: "en_US",
    type: "website",
    url: siteUrl ? new URL("/", siteUrl).toString() : undefined,
  },
  twitter: {
    card: "summary",
    title: "Abhishek Satyarum | AI & Data Science",
    description,
  },
  robots: {
    index: !isVercelPreview,
    follow: !isVercelPreview,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}