import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  level?: 1 | 2 | 3;
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  level = 2,
  className = "",
}: SectionHeadingProps) {
  const Heading = level === 1 ? "h1" : level === 2 ? "h2" : "h3";

  return (
    <div className={`section-heading-group ${className}`.trim()}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Heading className="section-title">{title}</Heading>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}
