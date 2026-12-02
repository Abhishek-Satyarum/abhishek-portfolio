
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import BackToTop from "@/components/BackToTop";
import { profile } from "@/content/profile";
import type { IconType } from "react-icons";
import {
  SiPython,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiFlask,
  SiFastapi,
  SiPandas,
  SiGit,
  SiGithub,
  SiPostman,
  SiStreamlit,
} from "react-icons/si";

import { FaJava } from "react-icons/fa";
import { BrainCircuit, Code2, Database, Sparkles } from "lucide-react";

const skillIcons: Record<string, IconType | typeof BrainCircuit> = {
  Python: SiPython,
  Java: FaJava,
  JavaScript: SiJavascript,
  SQL: Database,
  React: SiReact,
  "Node.js": SiNodedotjs,
  Flask: SiFlask,
  FastAPI: SiFastapi,
  Pandas: SiPandas,
  Git: SiGit,
  GitHub: SiGithub,
  Postman: SiPostman,
  Streamlit: SiStreamlit,
  "Generative AI": BrainCircuit,
  "Machine Learning": Sparkles,
};

export default function Home() {
  return (
    <>
      <div id="top" />
      <Navbar />

      <main className="relative overflow-hidden">
        <Hero />

        {/* About */}
        <section id="about" className="home-section">
          <div className="section-shell">
            <div className="grid gap-5 md:grid-cols-[220px_1fr] md:gap-12">
              <div>
                <p className="section-eyebrow">A little about me</p>
                <h2 className="section-heading">Beyond the code.</h2>
              </div>

              <div className="max-w-3xl">
                <p className="text-sm leading-7 text-zinc-400 sm:text-base sm:leading-8">
                  {profile.about}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {["AI & Data Science", "Software Development", "Problem Solving"].map(
                    (item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1.5 text-xs text-zinc-400"
                      >
                        {item}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Focus & Toolkit */}
        <section id="focus" className="home-section">
          <div className="section-shell">
            <div className="mb-8">
              <p className="section-eyebrow">What drives my work</p>
              <h2 className="section-heading">Focus & toolkit.</h2>
            </div>

            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              {/* Areas of focus */}
              <div>
                <div className="mb-5 flex items-center gap-2">
                  <Sparkles size={17} className="text-violet-400" />
                  <h3 className="text-sm font-semibold text-zinc-200">
                    Areas of Focus
                  </h3>
                </div>

                <div className="space-y-5">
                  {profile.focus.map((item, index) => (
                    <div key={item.title} className="flex gap-4">
                      <span className="mt-0.5 text-xs font-medium tabular-nums text-violet-400/80">
                        0{index + 1}
                      </span>
                      <div>
                        <h4 className="text-sm font-medium text-zinc-200">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-sm leading-6 text-zinc-500">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Toolkit */}
              <div>
                <div className="mb-5 flex items-center gap-2">
                  <Code2 size={17} className="text-violet-400" />
                  <h3 className="text-sm font-semibold text-zinc-200">
                    Technologies & tools
                  </h3>
                </div>

                <div className="space-y-6">
                  {profile.skills.map((group) => (
                    <div key={group.title}>
                      <p className="mb-3 text-xs font-medium uppercase tracking-[0.14em] text-zinc-500">
                        {group.title}
                      </p>

                      <div className="flex flex-wrap gap-2.5">
                        {group.items.map((skill) => {
                          const Icon = skillIcons[skill];

                          return (
                            <div
                              key={skill}
                              title={skill}
                              className="group inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.025] px-3 py-2 text-sm text-zinc-400 transition hover:-translate-y-0.5 hover:border-violet-400/30 hover:bg-violet-400/[0.06] hover:text-zinc-100"
                            >
                              {Icon ? (
                                <Icon
                                  size={17}
                                  className="shrink-0 text-zinc-400 transition group-hover:text-violet-300"
                                />
                              ) : (
                                <Database
                                  size={16}
                                  className="shrink-0 text-zinc-500"
                                />
                              )}
                              <span>{skill}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
