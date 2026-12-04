import type { ReactNode } from "react";

type ProjectDetailSectionProps = {
  number: string;
  title: string;
  children: ReactNode;
};

export default function ProjectDetailSection({
  number,
  title,
  children,
}: ProjectDetailSectionProps) {
  return (
    <section className="project-detail-section">
      <div className="project-detail-section-heading">
        <p className="eyebrow">{number}</p>
        <h2>{title}</h2>
      </div>
      <div className="project-detail-section-body">{children}</div>
    </section>
  );
}
