"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, type ReactNode } from "react";

import { useCurtain } from "@/components/layout/curtain-context";

const EASE = [0.22, 1, 0.36, 1] as const;

export function SectionTag({
  label,
  waitForIntro = false,
  className = "",
}: {
  label: string;
  waitForIntro?: boolean;
  className?: string;
}): ReactNode {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const { curtainOpened } = useCurtain();
  const inView = useInView(ref, {
    once: waitForIntro ? false : true,
    amount: waitForIntro ? 0.3 : 0.18,
  });
  const ready = !waitForIntro || Boolean(curtainOpened);
  const visible = Boolean(reducedMotion || (ready && inView));
  const letters = Array.from(label);

  return (
    <div
      ref={ref}
      aria-label={label}
      className={`inline-flex items-baseline select-none ${className}`}
    >
      <span className="inline-flex font-serif text-[2rem] leading-none font-normal italic tracking-tight text-foreground sm:text-[2.5rem] lg:text-[2.85rem]">
        {letters.map((char, idx) => (
          <motion.span
            key={`${char}-${idx}`}
            initial={
              reducedMotion
                ? false
                : { opacity: 0, y: 12, filter: "blur(4px)" }
            }
            animate={
              visible
                ? { opacity: 1, y: 0, filter: "blur(0px)" }
                : { opacity: 0, y: 12, filter: "blur(4px)" }
            }
            transition={{
              duration: reducedMotion ? 0 : 0.42,
              delay: !reducedMotion && visible ? idx * 0.045 : 0,
              ease: EASE,
            }}
            className="inline-block will-change-transform"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </span>
    </div>
  );
}
