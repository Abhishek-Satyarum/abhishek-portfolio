import CertificateGallery from "@/components/CertificateGallery";
import JourneySection from "@/components/JourneySection";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { certificates } from "@/content/certificates";
import { journey } from "@/content/journey";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Journey",
  description:
    "A record of the education, work and community experiences that have shaped how I learn and build.",
  pathname: "/journey",
});

export default function Journey() {
  const journeyItems = journey.filter((item) => item.type !== "Hackathon");

  return (
    <main className="journey-page">
      <section className="page-intro journey-intro">
        <Container>
          <SectionHeading
            level={1}
            eyebrow="Learning · Building · Contributing"
            title="My Journey"
            description="A record of the education, work and community experiences that have shaped how I learn and build."
          />
        </Container>
      </section>

      <section
        className="journey-timeline-section"
        aria-labelledby="journey-milestones-title"
      >
        <Container>
          <h2 className="sr-only" id="journey-milestones-title">
            Education, experience and community
          </h2>
          <JourneySection items={journeyItems} />
        </Container>
      </section>

      <section className="journey-certificates-section">
        <Container>
          <SectionHeading
            eyebrow="CERTIFICATES & RECOGNITION"
            title="Learning, contributing and growing."
            description="A few milestones that represent my learning journey, contributions and experiences."
            className="journey-certificates-heading"
          />
          <CertificateGallery certificates={certificates} />
        </Container>
      </section>

      <section className="page-section page-section-muted journey-closing">
        <Container>
          <SectionHeading
            eyebrow="What's next"
            title="Still learning. Still building."
            description="I'm currently focused on becoming a stronger software engineer while continuing to explore Generative AI, backend development, full-stack systems and cybersecurity."
          />
        </Container>
      </section>
    </main>
  );
}
