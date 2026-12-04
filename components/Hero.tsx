import Image from "next/image";
import { profile } from "@/content/profile";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SocialLinks from "@/components/ui/SocialLinks";
import {
  BriefcaseIcon,
  GraduationCapIcon,
  SparklesIcon,
  UsersIcon,
} from "@/components/ui/Icons";

const highlights = [
  {
    icon: GraduationCapIcon,
    title: "B.E. AI & Data Science",
    description: "University of Mumbai",
  },
  {
    icon: BriefcaseIcon,
    title: "Building real-world solutions",
    description: "Projects · Open source",
  },
  {
    icon: UsersIcon,
    title: "Events & achievements",
    description: "Hackathons · Community",
  },
  {
    icon: SparklesIcon,
    title: "Always learning",
    description: "Exploring new horizons",
  },
];

export default function Hero() {
  return (
    <section id="top" className="hero-section">
      <Container className="hero-layout">
        <div className="hero-copy">
          <p className="hero-eyebrow">{profile.eyebrow}</p>

          <h1 className="hero-name">
            Abhishek <span>Satyarum</span>
          </h1>

          <h2 className="hero-slogan">
            Turning ideas, experiments and problems into things{" "}
            <span className="accent-text">that work.</span>
          </h2>

          <p className="hero-summary">
            I&apos;m an Artificial Intelligence &amp; Data Science undergraduate
            focused on developing software and AI-driven applications.
          </p>

          <div className="hero-actions">
            <Button href={profile.resume} external variant="primary">
              View Resume <span aria-hidden="true">↗</span>
            </Button>
            <Button href="/projects">View Projects <span aria-hidden="true">→</span></Button>
          </div>

          <SocialLinks className="hero-socials" />
        </div>

        <div className="hero-portrait">
          <Image
            src={profile.image}
            alt="Abhishek Satyarum"
            width={1168}
            height={1347}
            priority
            sizes="(max-width: 767px) 90vw, 40vw"
          />
        </div>
      </Container>

      <Container className="hero-highlights">
        {highlights.map(({ icon: Icon, title, description }) => (
          <div key={title} className="hero-highlight">
            <Icon
              className="hero-highlight-icon"
              size={22}
              strokeWidth={1.7}
              aria-hidden="true"
            />
            <div>
              <p className="hero-highlight-title">{title}</p>
              <p className="hero-highlight-description">{description}</p>
            </div>
          </div>
        ))}
      </Container>
    </section>
  );
}
