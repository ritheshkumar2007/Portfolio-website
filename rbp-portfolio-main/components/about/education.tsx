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

type Entry = {
  school: string;
  degree: string;
  period: string;
  slug?: string;
};

const ENTRIES: Entry[] = [
  {
    school: "Madras Engineering College",
    degree: "B.E. in Computer Science and Engineering",
    period: "Pursuing",
  },
];

const ROW_HEIGHT = 72;

export function Education(): ReactNode {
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
        Education
      </motion.h3>
      <BlueprintCardFrame radius={32}>
        <div className="bg-surface-subtle dark:border-foreground/5 dark:bg-foreground/5 relative rounded-4xl border border-[rgba(10,10,10,0.08)] p-2 sm:p-4">
          <ul className="flex flex-col gap-2">
            {ENTRIES.map((entry, index) => (
              <motion.li
                key={`${entry.school}-${entry.period}`}
                initial={
                  reducedMotion
                    ? BLUEPRINT_REVEAL_ACTIVE
                    : BLUEPRINT_REVEAL_INITIAL
                }
                whileInView={BLUEPRINT_REVEAL_ACTIVE}
                viewport={BLUEPRINT_VIEWPORT}
                transition={{
                  duration: reducedMotion ? 0 : 0.48,
                  delay: reducedMotion ? 0 : index * 0.04,
                  ease: BLUEPRINT_EASE,
                }}
                className="bg-surface dark:border-foreground/5 dark:bg-background flex items-center gap-4 rounded-3xl border border-[rgba(10,10,10,0.08)] p-2 shadow-[0_1px_4px_rgba(10,10,10,0.03)] will-change-transform dark:shadow-none"
                style={{ minHeight: ROW_HEIGHT }}
              >
                <SchoolLogo entry={entry} />
                <div className="flex min-w-0 flex-col">
                  <span className="text-foreground text-[19px] font-semibold tracking-tight sm:text-[20px]">
                    {entry.school}
                  </span>
                  <span className="text-muted-foreground mt-0.5 text-base tracking-tight sm:text-[17px]">
                    {entry.degree}
                    <span className="text-foreground/35 mx-2">•</span>
                    <span className="text-muted-foreground">
                      {entry.period}
                    </span>
                  </span>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </BlueprintCardFrame>
    </div>
  );
}

function SchoolLogo({ entry }: { entry: Entry }): ReactNode {
  const initials = entry.school.charAt(0);
  return (
    <span
      className="bg-surface-subtle dark:border-foreground/15 inline-flex h-14 w-14 shrink-0 items-center justify-center border border-[rgba(10,10,10,0.12)] dark:bg-transparent"
      aria-hidden="true"
      style={{ borderRadius: 14 }}
    >
      {entry.slug ? (
        <img
          src={`https://cdn.simpleicons.org/${entry.slug}`}
          alt=""
          width={28}
          height={28}
          className="h-7 w-7"
          draggable={false}
        />
      ) : (
        <span className="text-foreground/80 dark:text-foreground/60 text-[20px] font-semibold tracking-tight">
          {initials}
        </span>
      )}
    </span>
  );
}
