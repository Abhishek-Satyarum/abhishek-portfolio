
import ProjectGrid from "@/components/ProjectGrid";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowUpRightIcon } from "@/components/ui/Icons";
import { projects } from "@/content/projects";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Projects",
  description:
    "A collection of projects, experiments and practical solutions across AI, software development and developer tools.",
  pathname: "/projects",
});

export default function Projects() {
  return (
    <main>
      <section className="page-intro projects-page-intro">
        <Container>
          <SectionHeading
            level={1}
            eyebrow="WHAT I'VE BEEN BUILDING"
            title={
              <>
                Projects<span className="accent-text">.</span>
              </>
            }
            description="A collection of projects, experiments and practical solutions across AI, software development and developer tools."
          />
        </Container>
      </section>

      <section className="page-section projects-collection">
        <Container>
          <div className="projects-section-heading">
            <SectionHeading
              eyebrow="SELECTED WORK"
              title="Things I've built"
              description="A closer look at ideas I've explored, problems I've worked on and solutions I've developed."
              className="projects-list-heading"
            />

            <span className="projects-count" aria-label={`${projects.length} projects`}>
              {String(projects.length).padStart(2, "0")} PROJECTS
            </span>
          </div>

          <ProjectGrid projects={projects} />

          <div className="projects-more">
            <p>Interested in exploring more of my work?</p>

            <a
              href="https://github.com/Abhishek-Satyarum"
              target="_blank"
              rel="noopener noreferrer"
              className="button button-secondary"
            >
              View more projects
              <ArrowUpRightIcon size={16} aria-hidden="true" />
            </a>
          </div>
        </Container>
      </section>
    </main>
  );
}
