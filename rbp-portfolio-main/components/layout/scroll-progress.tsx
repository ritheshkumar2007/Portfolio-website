"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import type { ReactNode } from "react";

export function ScrollProgressBar(): ReactNode {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[10001] h-[2px] bg-transparent"
    >
      <motion.div
        className="h-full w-full origin-left bg-[#00ff88] shadow-[0_0_10px_rgba(0,255,136,0.55)]"
        style={{ scaleX: reducedMotion ? scrollYProgress : smoothProgress }}
      />
    </div>
  );
}
