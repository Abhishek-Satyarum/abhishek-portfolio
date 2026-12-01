import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { profile } from "@/content/profile";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        {/* About */}
        <section
          id="about"
          className="border-t border-white/[0.06]"
        >
          <div className="mx-auto max-w-6xl px-6 py-9 md:py-11">
            <div className="grid gap-5 md:grid-cols-[220px_1fr] md:gap-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-400">
                  A little about me
                </p>

                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">
                  Beyond the code.
                </h2>
              </div>

              <p className="max-w-3xl text-sm leading-7 text-zinc-400 md:text-base">
                My journey in technology is driven by curiosity,
                experimentation and the desire to turn ideas into
                something tangible. Through personal projects,
                open-source contributions and collaborative experiences,
                I continue learning by building and exploring beyond
                the classroom.
              </p>
            </div>
          </div>
        </section>

        {/* Focus + Toolkit */}
        <section
          id="focus"
          className="border-t border-white/[0.06]"
        >
          <div className="mx-auto max-w-6xl px-6 py-9 md:py-11">
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-400">
                What I'm working on
              </p>

              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">
                Focus & toolkit.
              </h2>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              {/* Focus */}
              <div>
                <h3 className="mb-4 text-sm font-medium text-zinc-200">
                  Currently exploring
                </h3>

                <div className="space-y-3">
                  {profile.focus.map((item) => (
                    <div
                      key={item.title}
                      className="border-l-2 border-violet-400/40 pl-4"
                    >
                      <p className="text-sm font-medium text-zinc-200">
                        {item.title}
                      </p>

                      <p className="mt-1 text-sm leading-6 text-zinc-500">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div>
                <h3 className="mb-4 text-sm font-medium text-zinc-200">
                  Technologies & tools
                </h3>

                <div className="space-y-5">
                  {profile.skills.map((group) => (
                    <div key={group.title}>
                      <p className="mb-2 text-xs font-medium text-violet-300">
                        {group.title}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {group.items.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md border border-white/[0.08] bg-white/[0.025] px-3 py-1.5 text-sm text-zinc-400 transition hover:border-violet-400/30 hover:text-zinc-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="border-t border-white/[0.06]"
        >
          <div className="mx-auto max-w-6xl px-6 py-9 md:py-11">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-400">
                  Get in touch
                </p>

                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">
                  Let's build something.
                </h2>

                <p className="mt-2 text-sm text-zinc-500">
                  Open to opportunities, collaborations and conversations.
                </p>
              </div>

              <a
                href="mailto:satyarumabhishek@gmail.com"
                className="inline-flex w-fit items-center gap-2 rounded-full border border-violet-400/30 px-5 py-3 text-sm font-medium text-violet-300 transition hover:bg-violet-400/[0.08]"
              >
                Email me ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}