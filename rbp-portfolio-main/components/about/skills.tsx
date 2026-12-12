"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import {
  BLUEPRINT_EASE,
  BLUEPRINT_REVEAL_ACTIVE,
  BLUEPRINT_REVEAL_INITIAL,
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
  "Git & DevOps Workflows",
];

export function Skills(): ReactNode {
  const reducedMotion = useReducedMotion();

  return (
    <div className="flex flex-col gap-3">
      <motion.h3
        initial={
          reducedMotion ? BLUEPRINT_REVEAL_ACTIVE : BLUEPRINT_REVEAL_INITIAL
        }
        whileInView={BLUEPRINT_REVEAL_ACTIVE}
        viewport={BLUEPRINT_VIEWPORT}
        transition={{
          duration: reducedMotion ? 0 : 0.45,
          ease: BLUEPRINT_EASE,
        }}
        className="text-foreground text-[17px] font-semibold tracking-tight will-change-transform"
      >
        What I do
      </motion.h3>
      <BlueprintCardFrame radius={32}>
        <div className="bg-surface-subtle dark:border-foreground/5 dark:bg-foreground/5 rounded-4xl border border-[rgba(10,10,10,0.08)] p-4 sm:p-5 lg:p-6">
          <div className="flex flex-wrap gap-2.5 sm:gap-3.5">
            {SKILLS.map((skill, index) => (
              <motion.span
                key={skill}
                initial={
                  reducedMotion
                    ? BLUEPRINT_REVEAL_ACTIVE
                    : BLUEPRINT_REVEAL_INITIAL
                }
                whileInView={BLUEPRINT_REVEAL_ACTIVE}
                viewport={BLUEPRINT_VIEWPORT}
                whileHover={reducedMotion ? {} : { y: -3 }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : {
                        opacity: {
                          duration: 0.42,
                          delay: index * 0.04,
                          ease: BLUEPRINT_EASE,
                        },
                        y: { type: "spring", stiffness: 360, damping: 20 },
                        scale: { type: "spring", stiffness: 360, damping: 20 },
                      }
                }
                className="bg-surface text-foreground dark:border-foreground/8 dark:bg-background dark:text-foreground/85 inline-block cursor-default rounded-full border border-[rgba(10,10,10,0.08)] px-4 py-2 text-sm tracking-tight shadow-[0_1px_2px_rgba(10,10,10,0.04)] will-change-transform hover:border-[rgba(10,10,10,0.2)] sm:px-5 sm:py-2.5 sm:text-base dark:shadow-none dark:hover:border-white/20"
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
