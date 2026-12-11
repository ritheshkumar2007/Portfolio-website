"use client";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef, type ReactNode, type RefObject } from "react";

export const BLUEPRINT_EASE = [0.22, 1, 0.36, 1] as const;
export const BLUEPRINT_SPRING = {
  type: "spring",
  stiffness: 220,
  damping: 26,
} as const;
export const BLUEPRINT_VIEWPORT = {
  once: true,
  amount: 0.18,
} as const;

/**
 * Tracks scroll progress across ["start 92%", "start 35%"] and latches its
 * high-water mark so elements stay constructed once built ("once: true" feel)
 * while still scrubbing live during forward scroll.
 */
export function useLatchedBlueprintProgress(
  target: RefObject<HTMLElement | null>,
): MotionValue<number> {
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start 92%", "start 35%"],
  });
  const latched = useMotionValue(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));
    if (clamped > latched.get()) {
      latched.set(clamped);
    }
  });

  return useSpring(latched, { stiffness: 200, damping: 28, mass: 0.65 });
}

/**
 * Stage 1: Architectural 1px rule that draws itself horizontally (scaleX: 0 -> 1)
 * as the element enters the viewport.
 */
export function BlueprintRule({
  className = "",
}: {
  className?: string;
}): ReactNode {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = Boolean(useReducedMotion());
  const progress = useLatchedBlueprintProgress(ref);
  const scaleX = useTransform(progress, [0, 0.5], [0, 1], { clamp: true });
  const opacity = useTransform(progress, [0, 0.15, 0.6], [0, 0.85, 1], {
    clamp: true,
  });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`relative h-px w-full overflow-hidden ${className}`}
    >
      <motion.div
        style={{
          scaleX: reducedMotion ? 1 : scaleX,
          opacity: reducedMotion ? 1 : opacity,
          transformOrigin: "left center",
        }}
        className="h-full w-full bg-gradient-to-r from-black/25 via-black/15 to-transparent dark:from-white/25 dark:via-white/15 dark:to-transparent"
      />
    </div>
  );
}

/**
 * Stage 1 + Stage 2: Wraps a frosted surface card so it starts completely
 * invisible (opacity: 0), draws its 1px wireframe outline first (pathLength),
 * and expands its container (scale: 0.94 -> 1, opacity: 0 -> 1) on scroll.
 */
export function BlueprintCardFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
  radius?: number;
}): ReactNode {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = Boolean(useReducedMotion());
  const progress = useLatchedBlueprintProgress(frameRef);

  const surfaceScale = useTransform(progress, [0.1, 0.72], [0.94, 1], {
    clamp: true,
  });
  const surfaceOpacity = useTransform(progress, [0.06, 0.55], [0, 1], {
    clamp: true,
  });

  return (
    <div ref={frameRef} className="relative w-full">
      <motion.div
        style={{
          scale: reducedMotion ? 1 : surfaceScale,
          opacity: reducedMotion ? 1 : surfaceOpacity,
        }}
        className={`will-change-transform ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}
