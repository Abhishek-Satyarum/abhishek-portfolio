import Hero from "@/components/Hero";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  BrainCircuitIcon,
  CodeIcon,
  DatabaseIcon,
  FastApiIcon,
  FlaskIcon,
  GitIcon,
  GitHubIcon,
  JavaIcon,
  JavaScriptIcon,
  NodeIcon,
  PandasIcon,
  PostmanIcon,
  PythonIcon,
  ReactIcon,
  SparklesIcon,
  StreamlitIcon,
} from "@/components/ui/Icons";
import { profile } from "@/content/profile";
import type { ComponentType } from "react";

type SkillIcon = ComponentType<{ size?: number; className?: string }>;

const skillIcons: Record<string, SkillIcon> = {
  Python: PythonIcon,
  Java: JavaIcon,
  JavaScript: JavaScriptIcon,
  SQL: DatabaseIcon,
  React: ReactIcon,
  "Node.js": NodeIcon,
  Flask: FlaskIcon,
  FastAPI: FastApiIcon,
  Pandas: PandasIcon,
  Git: GitIcon,
  GitHub: GitHubIcon,
  Postman: PostmanIcon,
  Streamlit: StreamlitIcon,
  "Generative AI": BrainCircuitIcon,
  "Machine Learning": SparklesIcon,
};

export default function Home() {
  return (
    <main>
      <Hero />

      <section id="about" className="home-section">
        <Container>
          <div className="grid gap-5 md:grid-cols-[220px_1fr] md:gap-12">
            <SectionHeading eyebrow="A little about me" title="Beyond the code." />
            <div className="max-w-3xl">
              <p className="text-sm leading-7 text-zinc-400 sm:text-base sm:leading-8">
                {profile.about}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["AI & Data Science", "Software Development", "Problem Solving"].map(
                  (item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section id="focus" className="home-section">
        <Container>
          <SectionHeading
            eyebrow="What drives my work"
            title="Focus & toolkit."
            className="mb-8"
          />

          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <div className="mb-5 flex items-center gap-2">
                <SparklesIcon
                  size={17}
                  className="text-violet-300"
                  aria-hidden="true"
                />
                <h3 className="text-sm font-semibold text-zinc-200">
                  Areas of focus
                </h3>
              </div>

              <div className="space-y-5">
                {profile.focus.map((item, index) => (
                  <div key={item.title} className="flex gap-4">
                    <span className="mt-0.5 text-xs font-medium tabular-nums text-violet-300">
                      0{index + 1}
                    </span>
                    <div>
                      <h4 className="text-sm font-medium text-zinc-200">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-sm leading-6 text-zinc-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-5 flex items-center gap-2">
                <CodeIcon
                  size={17}
                  className="text-violet-300"
                  aria-hidden="true"
                />
                <h3 className="text-sm font-semibold text-zinc-200">
                  Technologies &amp; tools
                </h3>
              </div>

              <div className="space-y-6">
                {profile.skills.map((group) => (
                  <div key={group.title}>
                    <p className="mb-3 text-xs font-medium uppercase tracking-[0.14em] text-zinc-400">
                      {group.title}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((skill) => {
                        const Icon = skillIcons[skill] ?? DatabaseIcon;
                        return (
                          <span key={skill} className="chip inline-flex gap-2 px-3 py-2 text-sm">
                            <Icon
                              size={16}
                              className="shrink-0 text-zinc-400"
                              aria-hidden="true"
                            />
                            {skill}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
