
import ProjectCard from "@/components/ProjectCard";
import type { Project } from "@/content/projects";

type ProjectGridProps = {
  projects: Project[];
};

export default function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <div className="project-grid">
      {projects.map((project, index) => (
        <ProjectCard
          key={project.slug}
          project={project}
          priority={index === 0}
        />
      ))}
    </div>
  );
}
