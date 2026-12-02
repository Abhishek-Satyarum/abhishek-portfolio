
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { profile } from "@/content/profile";

const socialIcons = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  LeetCode: SiLeetcode,
  Email: Mail,
};

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-[#0b0e13]">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[500px] -translate-x-1/2 rounded-full bg-violet-500/[0.07] blur-[100px]" />

      <div className="relative mx-auto max-w-6xl px-5 pb-6 pt-12 sm:px-6 md:pt-14">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-lg">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
              Have something in mind?
            </p>

            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Have an idea?
              <br />
              <span className="text-zinc-400">
                Let's build something meaningful.
              </span>
            </h2>

            <Link
              href="/#contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-violet-300 transition hover:text-violet-200"
            >
              Start a conversation <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="flex flex-wrap gap-3">
            {profile.socialLinks.map((link) => {
              const Icon =
                socialIcons[link.label as keyof typeof socialIcons];

              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.label === "Email" ? undefined : "_blank"}
                  rel={
                    link.label === "Email"
                      ? undefined
                      : "noopener noreferrer"
                  }
                  aria-label={link.label}
                  title={link.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-400/10 hover:text-violet-300"
                >
                  <Icon size={17} />
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.07] pt-5 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p>
            Designed & built with curiosity by{" "}
            <span className="text-zinc-300">Abhishek.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
