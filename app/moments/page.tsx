import ExperienceSequence from "@/components/moments/ExperienceSequence";
import MomentImageFrame from "@/components/moments/MomentImageFrame";
import TrekkingJournal from "@/components/moments/TrekkingJournal";
import Container from "@/components/ui/Container";
import {
  experiences,
  openingImages,
  trekkingLocations,
} from "@/content/moments";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Moments",
  description:
    "A journal of events, community experiences and trails beyond the screen.",
  pathname: "/moments",
});

export default function MomentsPage() {
  return (
    <main className="moments-page">
      <section className="moments-opening" aria-labelledby="moments-title">
        <Container className="moments-opening-layout">
          <div className="moments-opening-copy">
            <p className="eyebrow">A collection of moments</p>
            <h1 className="moments-opening-title" id="moments-title">
              Beyond the <span>screen.</span>
            </h1>
            <p className="moments-opening-description">
              Experiences, ideas, people and places that make the journey
              meaningful.
            </p>
          </div>

          <div
            className="moments-opening-images"
            role="group"
            aria-label="Featured photographs"
          >
            {openingImages.map((image, index) => (
              <MomentImageFrame
                key={image.id}
                image={image}
                className={`moments-opening-frame moments-opening-frame--${index + 1}`}
                sizes="(max-width: 700px) 85vw, (max-width: 1152px) 50vw, 560px"
              />
            ))}
          </div>
        </Container>
      </section>

      <section
        className="moments-experiences"
        aria-labelledby="moments-experiences-title"
      >
        <Container>
          <header className="moments-section-heading">
            <p className="eyebrow">02 / Experiences</p>
            <h2 className="section-title" id="moments-experiences-title">
              Where ideas meet action.
            </h2>
            <p className="section-description">
              Every experience brings a different perspective, challenge and
              opportunity to grow.
            </p>
          </header>
        </Container>
        <ExperienceSequence experiences={experiences} />
      </section>

      <section
        className="moments-trekking"
        aria-labelledby="moments-trekking-title"
      >
        <Container>
          <header className="moments-section-heading moments-trekking-heading">
            <p className="eyebrow">03 / Trekking journal</p>
            <h2 className="section-title" id="moments-trekking-title">
              Away from the screen.
            </h2>
            <p className="section-description">
              Different trails, different views, and moments worth remembering.
            </p>
          </header>
          <TrekkingJournal locations={trekkingLocations} />
        </Container>
      </section>

      <section className="moments-closing" aria-labelledby="moments-closing-title">
        <Container>
          <div className="moments-closing-copy">
            <p className="eyebrow">04 / Closing frame</p>
            <h2 className="section-title" id="moments-closing-title">
              More moments ahead.
            </h2>
            <p className="section-description">
              Still learning, building, exploring and collecting stories along
              the way.
            </p>
          </div>
        </Container>
      </section>
    </main>
  );
}
