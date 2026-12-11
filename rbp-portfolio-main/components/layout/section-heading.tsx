"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, type ReactNode } from "react";

import { useCurtain } from "@/components/layout/curtain-context";
import {
  BLUEPRINT_REVEAL_ACTIVE,
  BLUEPRINT_REVEAL_INITIAL,
  BLUEPRINT_VIEWPORT,
} from "@/components/ui/blueprint-reveal";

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
  const inView = useInView(ref, BLUEPRINT_VIEWPORT);
  const ready = !waitForIntro || Boolean(curtainOpened);
  const visible = Boolean(reducedMotion || (ready && inView));
  const letters = Array.from(label);

  return (
    <div
      ref={ref}
      aria-label={label}
      className={`inline-flex items-baseline select-none ${className}`}
    >
      <span className="text-foreground inline-flex font-serif text-[2rem] leading-none font-normal tracking-tight italic sm:text-[2.5rem] lg:text-[2.85rem]">
        {letters.map((char, idx) => (
          <motion.span
            key={`${char}-${idx}`}
            initial={
              reducedMotion
                ? false
                : { ...BLUEPRINT_REVEAL_INITIAL, filter: "blur(4px)" }
            }
            animate={
              visible
                ? { ...BLUEPRINT_REVEAL_ACTIVE, filter: "blur(0px)" }
                : { ...BLUEPRINT_REVEAL_INITIAL, filter: "blur(4px)" }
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
