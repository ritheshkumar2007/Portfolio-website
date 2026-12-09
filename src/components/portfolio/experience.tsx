"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import { experience } from "@/components/portfolio/data";
import { Reveal } from "@/components/portfolio/motion-primitives";

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 72%", "end 72%"],
  });
  const reducedMotion = useReducedMotion();
  const springProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    mass: 0.4,
  });
  const progress = reducedMotion ? scrollYProgress : springProgress;
  const height = useTransform(progress, [0, 1], ["0%", "100%"]);

  return (
    <section
      aria-labelledby="experience-title"
      className="section-block experience-section"
      id="experience"
    >
      <div className="page-wrap">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">Where I&apos;ve been</p>
            <h2 className="section-title" id="experience-title">
              The work <span className="text-muted">so far.</span>
            </h2>
          </div>
          <a className="text-link experience-link" href="mailto:hello@example.com">
            Ask for my résumé <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </Reveal>

        <div className="timeline" ref={timelineRef}>
          <div aria-hidden="true" className="timeline-rail">
            <motion.div className="timeline-progress" style={{ height }} />
          </div>

          <div className="timeline-items">
            {experience.map((item, index) => (
              <Reveal className="timeline-item" delay={index * 0.08} key={`${item.company}-${item.period}`}>
                <span aria-hidden="true" className="timeline-node">
                  <span />
                </span>
                <div className="timeline-entry">
                  <div className="timeline-topline">
                    <span className="timeline-period">{item.period}</span>
                    <span className="timeline-location">{item.location}</span>
                  </div>
                  <h3 className="timeline-role">{item.role}</h3>
                  <p className="timeline-company">{item.company}</p>
                  <ul className="timeline-details">
                    {item.details.map((detail) => (
                      <li key={detail}>
                        <Check aria-hidden="true" size={15} />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
