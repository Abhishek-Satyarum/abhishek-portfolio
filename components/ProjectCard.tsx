
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import {
  ArrowUpRightIcon,
  GitHubIcon,
} from "@/components/ui/Icons";

type ProjectCardProps = {
  project: Project;
  priority?: boolean;
};

export default function ProjectCard({
  project,
  priority = false,
}: ProjectCardProps) {
  return (
    <article className="project-card">
      <Link
        href={`/projects/${project.slug}`}
        className="project-preview project-preview-media"
        aria-label={`Open ${project.title} project details`}
      >
        <Image
          src={project.image}
          alt={`${project.title} application interface screenshot`}
          fill
          loading={priority ? "eager" : "lazy"}
          sizes="(max-width: 767px) calc(100vw - 2.5rem), (max-width: 1216px) calc((100vw - 3.25rem) / 2), 560px"
          className="project-preview-image"
        />

        <span className="project-preview-indicator" aria-hidden="true">
          <ArrowUpRightIcon size={20} aria-hidden="true" />
        </span>
      </Link>

      <div className="project-card-content">
        <p className="project-card-category">{project.category}</p>
        <div className="project-card-heading">
          <h3 className="project-card-title">{project.title}</h3>
          <span className="project-status">{project.status}</span>
        </div>

        <p className="project-description">{project.description}</p>

        <div className="project-stack" aria-label="Technology stack">
          {project.stack.map((technology) => (
            <span key={technology} className="chip">
              {technology}
            </span>
          ))}
        </div>

        <div className="project-card-actions">
          <Link
            href={`/projects/${project.slug}`}
            className="button button-text"
            aria-label={`Read the ${project.title} project details`}
          >
            View project
            <ArrowUpRightIcon size={15} aria-hidden="true" />
          </Link>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} on GitHub`}
            className="button button-text"
          >
            <GitHubIcon size={15} aria-hidden="true" />
            GitHub
          </a>

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-text"
            >
              Live demo
              <ArrowUpRightIcon size={15} aria-hidden="true" />
            </a>
          )}

          {project.video && (
            <a
              href={project.video}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Watch the ${project.title} video demo`}
              className="button button-text"
            >
              Video demo
              <ArrowUpRightIcon size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
