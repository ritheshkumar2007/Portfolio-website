"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { useCurtain } from "@/components/layout/curtain-context";
import { Magnetic } from "@/components/ui/magnetic";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroCtas(): ReactNode {
  const reducedMotion = useReducedMotion();
  const { curtainOpened } = useCurtain();
  const active = Boolean(reducedMotion || curtainOpened);

  return (
    <LayoutGroup>
      <motion.div
        layout
        transition={{ layout: { duration: 0.55, ease: EASE } }}
        className="mt-2 flex flex-wrap items-center gap-3"
      >
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{
            duration: 0.7,
            delay: reducedMotion ? 0 : 0.24,
            ease: EASE,
          }}
        >
          <Magnetic strength={0.28} maxOffset={6}>
            <motion.a
              href="#contact"
              whileHover={reducedMotion ? {} : { scale: 1.02 }}
              whileTap={reducedMotion ? {} : { scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="focus-ring group bg-foreground text-background hover:bg-foreground/85 inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-xl px-7 py-3.5 text-base font-medium shadow-[0_10px_24px_-8px_rgba(10,10,10,0.28)] transition-colors"
            >
              Contact Me
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </motion.a>
          </Magnetic>
        </motion.div>

        <motion.div
          layout
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{
            opacity: {
              duration: 0.7,
              delay: reducedMotion ? 0 : 0.36,
              ease: EASE,
            },
            y: { duration: 0.7, delay: reducedMotion ? 0 : 0.36, ease: EASE },
            layout: { duration: 0.55, ease: EASE },
          }}
        >
          <Magnetic strength={0.28} maxOffset={6}>
            <motion.a
              href="#projects"
              whileHover={reducedMotion ? {} : { scale: 1.02 }}
              whileTap={reducedMotion ? {} : { scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="focus-ring group dark:border-foreground/10 dark:bg-background dark:text-foreground dark:hover:bg-foreground/5 inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border border-[#0A0A0A] bg-[#0A0A0A] px-7 py-3.5 text-base font-medium text-[#F8F9FA] shadow-[0_10px_24px_-8px_rgba(10,10,10,0.28)] transition-colors hover:bg-neutral-800 dark:shadow-2xl"
            >
              Explore My Projects
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </motion.a>
          </Magnetic>
        </motion.div>
      </motion.div>
    </LayoutGroup>
  );
}
