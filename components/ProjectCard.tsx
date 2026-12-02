
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#171b24] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-[#1a1e29] md:p-6">
      {/* Subtle hover glow */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-violet-500/[0.045] blur-3xl transition-opacity duration-300 group-hover:bg-violet-500/[0.09]" />

      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-violet-400">
            {project.category}
          </p>

          <h3 className="mt-3 text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-violet-200">
            {project.title}
          </h3>
        </div>

        <span className="shrink-0 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-[11px] text-zinc-400">
          {project.status}
        </span>
      </div>

      <p className="relative mt-4 flex-1 text-sm leading-7 text-zinc-400">
        {project.description}
      </p>

      <div className="relative mt-6 flex flex-wrap gap-2">
        {project.stack.map((technology) => (
          <span
            key={technology}
            className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2.5 py-1 text-[11px] text-zinc-300"
          >
            {technology}
          </span>
        ))}
      </div>

      <div className="relative mt-7 flex items-center justify-between border-t border-white/[0.07] pt-4">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-violet-400"
        >
          View project
          <ArrowUpRight
            size={15}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>

        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.title} on GitHub`}
          className="inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-white"
        >
          <span className="text-base">⌘</span>
          <span>GitHub</span>
        </a>
      </div>
    </article>
  );
}
