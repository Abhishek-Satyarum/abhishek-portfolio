"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { TrekkingLocation } from "@/content/moments";
import MomentImageFrame from "@/components/moments/MomentImageFrame";

type TrekkingJournalProps = {
  locations: TrekkingLocation[];
};

export default function TrekkingJournal({
  locations,
}: TrekkingJournalProps) {
  const shouldReduceMotion = useReducedMotion();
  const visibleLocations = locations.filter(
    (location) =>
      location.enabled &&
      location.images.length > 0 &&
      location.images.length <= 3,
  );

  return (
    <div className="trekking-composition">
      {visibleLocations.map((location, index) => (
        <motion.article
          className={`trek-location trek-location--${location.layout}`}
          key={location.id}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.45,
            delay: shouldReduceMotion ? 0 : index * 0.06,
          }}
        >
          <header className="trek-location-heading">
            <div>
              <h3 className="trek-location-title">{location.name}</h3>
              <p className="trek-location-place">{location.location}</p>
            </div>
            <span className="trek-location-number" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
          </header>

          {location.description && (
            <p className="trek-location-description">{location.description}</p>
          )}

          <div
            className={`trek-location-images trek-location-images--${location.images.length}`}
          >
            {location.images.map((image, imageIndex) => (
              <MomentImageFrame
                key={image.id}
                image={image}
                className={`trek-location-image trek-location-image--${imageIndex + 1}`}
                sizes="(max-width: 700px) 90vw, (max-width: 1023px) 45vw, 40vw"
              />
            ))}
          </div>
        </motion.article>
      ))}
    </div>
  );
}
