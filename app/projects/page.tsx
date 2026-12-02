
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectGrid from "@/components/ProjectGrid";
import { projects } from "@/content/projects";

export default function Projects() {
  const featuredProjects = projects.filter((project) => project.featured);
  const otherProjects = projects.filter((project) => !project.featured);

  return (
    <>
      <Navbar />

      <main className="min-h-screen">
        {/* Page introduction */}
        <section className="relative overflow-hidden border-b border-white/[0.06]">
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-violet-500/[0.07] blur-[110px]" />

          <div className="section-shell relative py-14 md:py-20">
            <p className="section-eyebrow">What I've been building</p>

            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">
              Projects<span className="text-violet-400">.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-zinc-400 md:text-base">
              A collection of projects, experiments and practical solutions
              across AI, software development and developer tools.
            </p>
          </div>
        </section>

        {/* Featured projects */}
        {featuredProjects.length > 0 && (
          <section className="section-shell py-12 md:py-16">
            <div className="mb-7">
              <p className="section-eyebrow">Selected work</p>
              <h2 className="section-heading">Featured projects</h2>
            </div>

            <ProjectGrid projects={featuredProjects} />
          </section>
        )}

        {/* Other projects */}
        {otherProjects.length > 0 && (
          <section className="border-t border-white/[0.06] bg-white/[0.015]">
            <div className="section-shell py-12 md:py-16">
              <div className="mb-7">
                <p className="section-eyebrow">More experiments</p>
                <h2 className="section-heading">Other projects</h2>
                <p className="mt-3 max-w-xl text-sm leading-7 text-zinc-400">
                  More experiments, collaborations and development work.
                </p>
              </div>

              <ProjectGrid projects={otherProjects} />

              <a
                href="https://github.com/Abhishek-Satyarum"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-zinc-300 transition-colors hover:text-violet-400"
              >
                Explore more on GitHub
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}
