import type { JourneyItem } from "@/content/journey";

type JourneySectionProps = {
  items: JourneyItem[];
};

const categoryLabels: Record<JourneyItem["type"], string> = {
  Education: "Education",
  Experience: "Experience",
  Community: "Community & Leadership",
  Hackathon: "Hackathon",
};

export default function JourneySection({
  items,
}: JourneySectionProps) {
  return (
    <div className="journey-timeline">
      {items.map((item) => (
        <article className="journey-timeline-item" key={item.title}>
          <time className="journey-date">{item.period}</time>
          <span className="journey-marker" aria-hidden="true" />

          <div className="journey-entry">
            <p className="journey-category">{categoryLabels[item.type]}</p>
            <h3 className="journey-title">{item.title}</h3>
            <p className="journey-organization">{item.organization}</p>
            <p className="journey-description">{item.description}</p>

            {item.highlights && item.highlights.length > 0 && (
              <ul className="journey-highlights">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}