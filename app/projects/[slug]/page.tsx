import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Container from "@/components/ui/Container";
import ProjectDetailSection from "@/components/ProjectDetailSection";
import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  GitHubIcon,
} from "@/components/ui/Icons";
import { projects } from "@/content/projects";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return {
    title: `${project.title} | Abhishek Satyarum`,
    description: project.description,
    openGraph: {
      title: `${project.title} | Abhishek Satyarum`,
      description: project.description,
      type: "article",
    },
    twitter: {
      card: "summary",
      title: `${project.title} | Abhishek Satyarum`,
      description: project.description,
    },
  };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <Suspense fallback={<ProjectDetailFallback />}>
      <ProjectPageContent params={params} />
    </Suspense>
  );
}

function ProjectDetailFallback() {
  return (
    <main className="project-detail-page" aria-busy="true">
      <section className="project-detail-intro">
        <Container>
          <Link href="/projects" className="button button-text project-back-link">
            <ArrowLeftIcon size={15} aria-hidden="true" />
            All projects
          </Link>
          <p className="eyebrow">PROJECT CASE STUDY</p>
          <h1 className="project-detail-title" role="status">
            Loading project...
          </h1>
        </Container>
      </section>
    </main>
  );
}

async function ProjectPageContent({ params }: ProjectPageProps) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = projects[projectIndex];

  if (!project) {
    notFound();
  }

  const previousProject = projects[projectIndex - 1];
  const nextProject = projects[projectIndex + 1];

  return (
    <main className="project-detail-page">
      <section className="project-detail-intro">
        <Container>
          <Link href="/projects" className="button button-text project-back-link">
            <ArrowLeftIcon size={15} aria-hidden="true" />
            All projects
          </Link>

          <div className="project-detail-meta">
            <p className="eyebrow">
              <span className="project-detail-number">01 /</span>{" "}
              {project.category}
            </p>
            <span className="project-status">{project.status}</span>
          </div>

          <h1 className="project-detail-title">{project.title}</h1>
          <p className="project-detail-summary">{project.description}</p>

          <div className="project-detail-actions">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-secondary"
            >
              <GitHubIcon size={16} aria-hidden="true" />
              View source on GitHub
              <ArrowUpRightIcon size={14} aria-hidden="true" />
            </a>

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-secondary"
              >
                Live demo
                <ArrowUpRightIcon size={14} aria-hidden="true" />
              </a>
            )}

            {project.video && (
              <a
                href={project.video}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-secondary"
              >
                Watch video demo
                <ArrowUpRightIcon size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        </Container>
      </section>

      <section className="project-detail-preview" aria-label="Project preview">
        <Container>
          <p className="eyebrow project-preview-label">02 / Project preview</p>
          <figure className="project-detail-image">
            <Image
              src={project.image}
              alt={`${project.title} application interface screenshot`}
              fill
              loading="eager"
              sizes="(max-width: 767px) calc(100vw - 2.5rem), (max-width: 1216px) calc(100vw - 4rem), 1152px"
              className="project-detail-image-content"
            />
          </figure>
        </Container>
      </section>

      <div className="project-detail-content">
        <Container>
          <ProjectDetailSection number="03" title="Overview">
            <p>{project.overview}</p>
          </ProjectDetailSection>

          <ProjectDetailSection number="04" title="Problem statement">
            <p>{project.problem}</p>
          </ProjectDetailSection>

          <ProjectDetailSection number="05" title="Solution">
            <p>{project.solution}</p>
          </ProjectDetailSection>

          <ProjectDetailSection number="06" title="Key features">
            <ul className="project-feature-list">
              {project.features.map((feature) => (
                <li className="project-feature" key={feature.title}>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </li>
              ))}
            </ul>
          </ProjectDetailSection>

          <ProjectDetailSection number="07" title="Technology stack">
            <ul className="project-tech-list" aria-label="Technologies used">
              {project.stack.map((technology) => (
                <li className="chip" key={technology}>
                  {technology}
                </li>
              ))}
            </ul>
          </ProjectDetailSection>

          <ProjectDetailSection
            number="08"
            title="Implementation highlights"
          >
            <ul className="project-detail-list">
              {project.implementation.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </ProjectDetailSection>

          <ProjectDetailSection number="09" title="Learning and takeaways">
            <ul className="project-detail-list">
              {project.takeaways.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </ProjectDetailSection>

          <ProjectDetailSection number="10" title="Project links">
            <div className="project-detail-actions">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-secondary"
              >
                <GitHubIcon size={16} aria-hidden="true" />
                GitHub repository
                <ArrowUpRightIcon size={14} aria-hidden="true" />
              </a>
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-secondary"
                >
                  Live demo
                  <ArrowUpRightIcon size={14} aria-hidden="true" />
                </a>
              )}
              {project.video && (
                <a
                  href={project.video}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-secondary"
                >
                  Video demo
                  <ArrowUpRightIcon size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          </ProjectDetailSection>

          <nav
            className="project-navigation"
            aria-label="11. Project navigation"
          >
            <div className="project-navigation-side">
              {previousProject && (
                <Link
                  href={`/projects/${previousProject.slug}`}
                  className="project-navigation-link"
                >
                  <span className="eyebrow">Previous project</span>
                  <span className="project-navigation-title">
                    <ArrowLeftIcon size={15} aria-hidden="true" />
                    {previousProject.title}
                  </span>
                </Link>
              )}
            </div>

            <Link href="/projects" className="button button-text">
              <ArrowLeftIcon size={15} aria-hidden="true" />
              Back to all projects
            </Link>

            <div className="project-navigation-side project-navigation-next">
              {nextProject && (
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="project-navigation-link"
                >
                  <span className="eyebrow">Next project</span>
                  <span className="project-navigation-title">
                    {nextProject.title}
                    <ArrowUpRightIcon size={15} aria-hidden="true" />
                  </span>
                </Link>
              )}
            </div>
          </nav>
        </Container>
      </div>
    </main>
  );
}
