"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import {
  BLUEPRINT_EASE,
  BLUEPRINT_VIEWPORT,
  BlueprintCardFrame,
} from "@/components/ui/blueprint-reveal";

const SKILLS = [
  "UI Design",
  "Frontend Development",
  "Full Stack Engineering",
  "React & Angular",
  "Node.js & Express.js",
  "MongoDB & SQL",
  "REST APIs",
  "Cloud (AWS & Azure)",
  "Docker & Kubernetes",
  "CI/CD with Jenkins",
  "Git & Toggl Workflows",
];

export function Skills(): ReactNode {
  const reducedMotion = useReducedMotion();

  return (
    <div className="flex flex-col gap-3">
      <motion.h3
        initial={reducedMotion ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={BLUEPRINT_VIEWPORT}
        transition={{ duration: 0.45, ease: BLUEPRINT_EASE }}
        className="text-[15px] font-semibold tracking-tight text-foreground will-change-transform"
      >
        What I do
      </motion.h3>
      <BlueprintCardFrame radius={32}>
        <div className="rounded-4xl border border-[rgba(10,10,10,0.08)] bg-surface-subtle p-3 sm:p-4 lg:p-5 dark:border-foreground/5 dark:bg-foreground/5">
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {SKILLS.map((skill, index) => (
              <motion.span
                key={skill}
                initial={reducedMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={BLUEPRINT_VIEWPORT}
                whileHover={reducedMotion ? {} : { y: -3 }}
                transition={{
                  opacity: {
                    duration: 0.42,
                    delay: reducedMotion ? 0 : index * 0.04,
                    ease: BLUEPRINT_EASE,
                  },
                  y: { type: "spring", stiffness: 360, damping: 20 },
                }}
                className="inline-block cursor-default rounded-full border border-[rgba(10,10,10,0.08)] bg-surface px-3 py-1.5 text-[13px] tracking-tight text-foreground shadow-[0_1px_2px_rgba(10,10,10,0.04)] will-change-transform hover:border-[rgba(10,10,10,0.2)] sm:px-4 sm:py-2 sm:text-[15px] dark:border-foreground/8 dark:bg-background dark:text-foreground/85 dark:shadow-none dark:hover:border-white/20"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>
      </BlueprintCardFrame>
    </div>
  );
}
