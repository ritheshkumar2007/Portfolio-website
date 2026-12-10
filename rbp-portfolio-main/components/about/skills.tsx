"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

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

const EASE = [0.22, 1, 0.36, 1] as const;

export function Skills(): ReactNode {
  const reducedMotion = useReducedMotion();

  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-[15px] font-semibold tracking-tight text-foreground">
        What I do
      </h3>
      <div className="rounded-4xl border border-foreground/5 bg-foreground/2 p-3 sm:p-4 lg:p-5 dark:bg-foreground/5">
        <div className="flex flex-wrap gap-2 sm:gap-3">
          {SKILLS.map((skill, index) => (
            <motion.span
              key={skill}
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={reducedMotion ? {} : { y: -3 }}
              transition={{
                opacity: {
                  duration: 0.45,
                  delay: reducedMotion ? 0 : index * 0.04,
                  ease: EASE,
                },
                y: { type: "spring", stiffness: 360, damping: 20 },
              }}
              className="inline-block cursor-default rounded-full border border-foreground/8 bg-background px-3 py-1.5 text-[13px] tracking-tight text-foreground/85 will-change-transform sm:px-4 sm:py-2 sm:text-[15px]"
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </div>
    </div>
  );
}
