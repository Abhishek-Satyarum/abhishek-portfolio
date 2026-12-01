import Image from "next/image";
import Link from "next/link";
import {
  GraduationCap,
  BriefcaseBusiness,
  Trophy,
  ChartNoAxesColumnIncreasing,
  Mail,
} from "lucide-react";

import { Github, Linkedin } from "lucide-brands";
import { profile } from "@/content/profile";

function LeetCodeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M16.8 2.8 9.2 10.4"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="m8.2 13.2 7.2-7.2"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M6.8 16.2 11 20.4c1.8 1.8 4.4 1.8 6.2 0"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M10.8 14.4h8"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

const socialLinks = [
  {
    label: "Github",
    href: "https://github.com/Abhishek-Satyarum",
    icon: <Github size={20} />,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/abhisheksatyarum05/",
    icon: <Linkedin size={20} />,
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/Abhishek-Satyarum/",
    icon: <LeetCodeIcon />,
  },
  {
    label: "Email",
    href: "mailto:satyarumabhishek@gmail.com",
    icon: <Mail size={20} />,
  },
];

const highlights = [
  {
    icon: <GraduationCap size={27} />,
    title: "B.E. AI & Data Science",
    description: "University of Mumbai",
  },
  {
    icon: <BriefcaseBusiness size={27} />,
    title: "Building Real-World Solutions",
    description: "Projects · Open Source · Innovation",
  },
  {
    icon: <Trophy size={27} />,
    title: "Events & Achievements",
    description: "Hackathons · Community",
  },
  {
    icon: <ChartNoAxesColumnIncreasing size={27} />,
    title: "Always Learning",
    description: "Exploring New Horizons",
  },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-20 h-[650px] w-[650px] rounded-full bg-violet-500/[0.08] blur-[110px]"
      />

      <div className="pointer-events-none absolute -left-48 bottom-[-180px] h-[400px] w-[400px] rounded-full bg-violet-500/[0.06] blur-[100px]" />

      <div className="relative mx-auto grid max-w-6xl items-center px-6 pb-0 pt-10 lg:grid-cols-[1.12fr_0.88fr] lg:pt-12">
        {/* Left content */}
        <div className="relative z-20 pb-8 lg:pb-16">
          {/* Eyebrow */}
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-violet-400/15 bg-violet-400/[0.05] px-4 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-violet-400" />

            <span className="text-sm text-zinc-300">
              AI & Software Development
            </span>
          </div>

          {/* Name */}
          <h1 className="text-[3.2rem] font-bold leading-[1.02] tracking-[-0.055em] sm:text-6xl lg:text-[4.5rem]">
            <span className="text-white">Abhishek </span>
            <span className="text-violet-400">Satyarum</span>
          </h1>

          {/* Slogan */}
          <h2 className="mt-6 max-w-3xl text-3xl font-semibold leading-[1.16] tracking-tight text-white sm:text-4xl lg:text-[3rem]">
            Turning ideas, experiments and problems into things{" "}
            <span className="text-violet-400">
              that work.
            </span>
          </h2>

          {/* Summary */}
          <p className="mt-5 max-w-xl text-base leading-7 text-zinc-400">
            I'm an Artificial Intelligence & Data Science undergraduate
            focused on developing software and AI-driven applications.
          </p>

          {/* Actions */}
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-violet-400 px-5 py-3 text-sm font-semibold text-[#101318] transition hover:-translate-y-0.5 hover:bg-violet-300"
            >
              View Resume
              <span>↗</span>
            </a>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-zinc-200 transition hover:-translate-y-0.5 hover:border-violet-400/40 hover:text-violet-300"
            >
              View Projects
              <span>→</span>
            </Link>
          </div>

          {/* Social icons */}
          <div className="mt-6 flex items-center gap-3">
            {socialLinks.map((link) => (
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
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.02] text-zinc-300 transition hover:border-violet-400/40 hover:bg-violet-400/[0.08] hover:text-violet-300"
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Portrait */}
        <div className="relative mx-auto flex h-[380px] w-full max-w-[460px] items-end justify-center lg:h-[540px] lg:max-w-none">
          {/* Decorative rings */}
          <div
            aria-hidden="true"
            className="absolute bottom-[15%] right-[4%] h-[300px] w-[300px] rounded-full border border-violet-400/[0.13] bg-violet-500/[0.03] lg:h-[390px] lg:w-[390px]"
          />

          <div
            aria-hidden="true"
            className="absolute bottom-[16%] right-[12%] h-[280px] w-[280px] rounded-full bg-violet-500/[0.12] blur-[90px]"
          />

          {/* Code decoration */}
          <div
            aria-hidden="true"
            className="absolute left-[3%] top-[28%] text-5xl font-semibold text-violet-400/50"
          >
            &lt;/&gt;
          </div>

          {/* Build Innovate Grow */}
          <div className="absolute right-0 top-[12%] z-20 rounded-2xl border border-violet-400/[0.15] bg-[#17151f]/80 px-5 py-5 font-mono text-base leading-7 text-zinc-300 backdrop-blur-md">
            <p>Build.</p>
            <p>Innovate.</p>
            <p className="text-violet-400">Grow.</p>
          </div>

          {/* Portrait */}
          <Image
            src={profile.image}
            alt="Abhishek Satyarum"
            width={1168}
            height={1347}
            priority
            className="relative z-10 h-full w-auto max-w-full object-contain object-bottom"
          />

          {/* Fade at the bottom */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 z-20 h-24 w-full bg-gradient-to-t from-[#101318] to-transparent"
          />
        </div>
      </div>

      {/* Bottom information strip */}
      <div className="relative z-30 mx-auto max-w-6xl px-6 pb-5">
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#11131a]/90 backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, index) => (
            <div
              key={item.title}
              className={`flex items-center gap-4 px-5 py-4 ${
                index !== highlights.length - 1
                  ? "border-b border-white/[0.07] lg:border-b-0 lg:border-r"
                  : ""
              } ${
                index === 1
                  ? "sm:border-r sm:border-white/[0.07] lg:border-r"
                  : ""
              } ${
                index === 2
                  ? "lg:border-r"
                  : ""
              }`}
            >
              <div className="shrink-0 text-zinc-300">
                {item.icon}
              </div>

              <div className="min-w-0">
                <p className="text-sm font-medium text-zinc-200">
                  {item.title}
                </p>

                <p className="mt-1 text-xs leading-5 text-zinc-500">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}