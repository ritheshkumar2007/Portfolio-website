"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState, type ReactNode } from "react";

import {
  BLUEPRINT_EASE,
  BLUEPRINT_REVEAL_ACTIVE,
  BLUEPRINT_REVEAL_INITIAL,
  BLUEPRINT_VIEWPORT,
  BlueprintCardFrame,
} from "@/components/ui/blueprint-reveal";

type Entry = {
  company: string;
  role: string;
  period: string;
  slug?: string;
  brand?: string;
};

const ENTRIES: Entry[] = [
  {
    company: "Independent & Academic Projects",
    role: "Full Stack Developer & DevOps Engineer",
    period: "Present",
    brand: "#18181B",
  },
  {
    company: "Freelance & Internships",
    role: "Open to opportunities in Chennai & Remote",
    period: "Available",
    brand: "#27272A",
  },
];

const COLLAPSED_COUNT = 2.5;
const ROW_HEIGHT = 72;
const ROW_GAP = 8;

export function Experience(): ReactNode {
  const reducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const collapsedHeight =
    Math.floor(COLLAPSED_COUNT) * ROW_HEIGHT +
    Math.floor(COLLAPSED_COUNT) * ROW_GAP +
    (COLLAPSED_COUNT % 1) * ROW_HEIGHT;
  const hiddenCount = ENTRIES.length - Math.floor(COLLAPSED_COUNT);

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
        Experience
      </motion.h3>
      <BlueprintCardFrame radius={32}>
        <div
          className={`bg-surface-subtle dark:border-foreground/5 dark:bg-foreground/5 relative overflow-hidden rounded-4xl border border-[rgba(10,10,10,0.08)] px-2 pt-2 sm:px-4 sm:pt-4 ${
            open || hiddenCount <= 0 ? "pb-2 sm:pb-4" : "pb-0"
          }`}
        >
          <motion.div
            className="relative"
            initial={false}
            animate={{
              height: open || hiddenCount <= 0 ? "auto" : collapsedHeight,
            }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: "hidden" }}
          >
            <ul className="flex flex-col gap-2">
              {ENTRIES.map((entry, index) => (
                <motion.li
                  key={`${entry.company}-${entry.period}`}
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
                  <CompanyLogo entry={entry} />
                  <div className="flex min-w-0 flex-col">
                    <span className="text-foreground text-[19px] font-semibold tracking-tight sm:text-[20px]">
                      {entry.company}
                    </span>
                    <span className="text-muted-foreground mt-0.5 text-base tracking-tight sm:text-[17px]">
                      {entry.role}
                      <span className="text-foreground/35 mx-2">•</span>
                      <span className="text-muted-foreground">
                        {entry.period}
                      </span>
                    </span>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <AnimatePresence>
            {!open && hiddenCount > 0 && (
              <motion.div
                key="fade"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0"
                style={{
                  height: ROW_HEIGHT,
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                  maskImage:
                    "linear-gradient(to bottom, transparent 0%, black 80%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, transparent 0%, black 80%)",
                }}
              />
            )}
          </AnimatePresence>

          {hiddenCount > 0 && (
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              className={`focus-ring text-foreground flex w-full cursor-pointer items-center justify-center gap-1.5 bg-transparent text-[17px] font-medium tracking-tight ${
                open
                  ? "relative mt-4"
                  : "absolute inset-x-0 bottom-0 z-10 py-3 sm:py-4"
              }`}
            >
              {open ? "Show less" : `Show ${hiddenCount} more`}
              <motion.span
                animate={{ rotate: open ? 180 : 0 }}
                transition={{ duration: 0.25 }}
                className="inline-flex"
              >
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </motion.span>
            </button>
          )}
        </div>
      </BlueprintCardFrame>
    </div>
  );
}

function CompanyLogo({ entry }: { entry: Entry }): ReactNode {
  const initials = entry.company.charAt(0);
  return (
    <span
      className="ring-foreground/8 inline-flex h-14 w-14 shrink-0 items-center justify-center bg-white ring-1 dark:ring-white/10"
      aria-hidden="true"
      style={{
        borderRadius: 14,
        ...(entry.slug ? {} : { backgroundColor: entry.brand }),
      }}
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
        <span className="text-[20px] font-semibold tracking-tight text-white">
          {initials}
        </span>
      )}
    </span>
  );
}
