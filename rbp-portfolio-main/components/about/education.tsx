"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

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

const ROW_HEIGHT = 64;

export function Education(): ReactNode {
  const reducedMotion = useReducedMotion();

  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
        Education
      </h3>
      <div className="relative rounded-4xl border border-[rgba(10,10,10,0.08)] bg-surface-subtle p-2 sm:p-4 dark:border-foreground/5 dark:bg-foreground/5">
        <ul className="flex flex-col gap-2">
          {ENTRIES.map((entry, index) => (
            <motion.li
              key={`${entry.school}-${entry.period}`}
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: reducedMotion ? 0 : index * 0.08,
                ease: EASE,
              }}
              className="flex items-center gap-4 rounded-3xl border border-[rgba(10,10,10,0.08)] bg-surface p-2 shadow-[0_1px_4px_rgba(10,10,10,0.03)] will-change-transform dark:border-foreground/5 dark:bg-background dark:shadow-none"
              style={{ minHeight: ROW_HEIGHT }}
            >
              <SchoolLogo entry={entry} />
              <div className="flex min-w-0 flex-col">
                <span className="text-foreground text-[17px] font-semibold tracking-tight sm:text-[18px]">
                  {entry.school}
                </span>
                <span className="text-muted-foreground mt-0.5 text-[14px] tracking-tight sm:text-[15px]">
                  {entry.degree}
                  <span className="text-foreground/35 mx-2">•</span>
                  <span className="text-muted-foreground">{entry.period}</span>
                </span>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function SchoolLogo({ entry }: { entry: Entry }): ReactNode {
  const initials = entry.school.charAt(0);
  return (
    <span
      className="inline-flex h-12 w-12 shrink-0 items-center justify-center border border-[rgba(10,10,10,0.12)] bg-surface-subtle dark:border-foreground/15 dark:bg-transparent"
      aria-hidden="true"
      style={{ borderRadius: 14 }}
    >
      {entry.slug ? (
        <img
          src={`https://cdn.simpleicons.org/${entry.slug}`}
          alt=""
          width={24}
          height={24}
          className="h-6 w-6"
          draggable={false}
        />
      ) : (
        <span className="text-[18px] font-semibold tracking-tight text-foreground/80 dark:text-foreground/60">
          {initials}
        </span>
      )}
    </span>
  );
}
