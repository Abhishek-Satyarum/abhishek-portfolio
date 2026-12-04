"use client";

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef, useState } from "react";
import type { Experience } from "@/content/moments";
import MomentImageFrame from "@/components/moments/MomentImageFrame";

type ExperienceSequenceProps = {
  experiences: Experience[];
};

export default function ExperienceSequence({
  experiences,
}: ExperienceSequenceProps) {
  const sequenceRef = useRef<HTMLDivElement>(null);
  const count = experiences.length;
  const lastSlideOffset =
    count > 1 ? `${-((count - 1) / count) * 100}%` : "0%";
  const { scrollYProgress } = useScroll({
    target: sequenceRef,
    offset: ["start 68px", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", lastSlideOffset]);
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (shouldReduceMotion || count < 2) {
      return;
    }

    const nextIndex = Math.min(
      count - 1,
      Math.round(progress * (count - 1)),
    );
    setActiveIndex((currentIndex) =>
      currentIndex === nextIndex ? currentIndex : nextIndex,
    );
  });

  if (count === 0) {
    return null;
  }

  const activeExperience = experiences[activeIndex] ?? experiences[0];

  return (
    <div
      className="experience-scroll"
      ref={sequenceRef}
      style={{ height: `calc(${count * 100}svh - 4.25rem)` }}
    >
      <div className="experience-scroll-stage">
        <div className="experience-sequence-status">
          <span>Selected experiences</span>
          <span aria-hidden="true">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(count).padStart(2, "0")}
          </span>
        </div>

        <div className="experience-track-window">
          <motion.div
            className="experience-track"
            style={
              shouldReduceMotion
                ? { width: "100%" }
                : { x, width: `${count * 100}%` }
            }
          >
            {experiences.map((experience) => (
              <article
                className="experience-scene"
                key={experience.id}
                aria-label={`${experience.title}, ${experience.category}`}
                style={{
                  width: `${100 / count}%`,
                  flex: `0 0 ${100 / count}%`,
                }}
              >
                <div className="experience-scene-inner">
                  <div className="experience-scene-copy">
                    <p className="experience-scene-kicker">
                      <span>
                        {String(experience.number).padStart(2, "0")} /{" "}
                        {String(count).padStart(2, "0")}
                      </span>
                      <span>{experience.category}</span>
                    </p>
                    <h3 className="experience-scene-title">
                      {experience.title}
                    </h3>
                    {experience.organization && (
                      <p className="experience-scene-organization">
                        {experience.organization}
                      </p>
                    )}
                    {(experience.role ||
                      experience.project ||
                      experience.idea) && (
                      <p className="experience-scene-context">
                        {experience.role && (
                          <span>Role · {experience.role}</span>
                        )}
                        {experience.project && (
                          <span>Project · {experience.project}</span>
                        )}
                        {experience.idea && (
                          <span>Idea · {experience.idea}</span>
                        )}
                      </p>
                    )}
                    <p className="experience-scene-description">
                      {experience.description}
                    </p>
                    <p className="experience-scene-date">
                      <time>{experience.date}</time>
                    </p>
                  </div>

                  <div
                    className={`experience-visual experience-visual--${experience.layout}`}
                  >
                    {experience.images.length > 0 && (
                      <div className="experience-photo-layout">
                        {experience.images.map((image, index) => (
                          <MomentImageFrame
                            key={image.id}
                            image={image}
                            className={`experience-photo experience-photo--${index + 1}`}
                            sizes="(max-width: 900px) 90vw, 65vw"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </div>

        <div
          className="experience-progress"
          role="progressbar"
          aria-label="Experience sequence progress"
          aria-valuemin={1}
          aria-valuemax={count}
          aria-valuenow={activeIndex + 1}
          aria-valuetext={`Experience ${activeIndex + 1} of ${count}: ${activeExperience.title}`}
        >
          <span
            className="experience-progress-fill"
            style={{ width: `${((activeIndex + 1) / count) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
