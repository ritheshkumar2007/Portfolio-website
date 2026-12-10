"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

import { useCurtain } from "./curtain-context";

const SPLIT_EASE = [0.76, 0, 0.24, 1] as const;

export function SplitCurtain(): ReactNode {
  const reducedMotion = useReducedMotion();
  const { setCurtainOpened } = useCurtain();
  const [progress, setProgress] = useState(0);
  const [splitting, setSplitting] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      const raf = requestAnimationFrame(() => setCurtainOpened(true));
      return () => cancelAnimationFrame(raf);
    }

    const duration = 850;
    const start = performance.now();
    let raf = 0;
    let splitTimer = 0;

    const tick = (now: number): void => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.min(100, Math.round(eased * 100));
      setProgress(next);

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        splitTimer = window.setTimeout(() => {
          setSplitting(true);
          setCurtainOpened(true);
        }, 120);
      }
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(splitTimer);
    };
  }, [reducedMotion, setCurtainOpened]);

  if (dismissed || reducedMotion) return null;

  const formatted = `${String(progress).padStart(2, "0")}%`;

  return (
    <AnimatePresence>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[10002] overflow-hidden"
      >
        {/* Top Curtain Half */}
        <motion.div
          initial={{ y: "0%" }}
          animate={{ y: splitting ? "-100%" : "0%" }}
          transition={{ duration: 0.8, ease: SPLIT_EASE }}
          onAnimationComplete={() => {
            if (splitting) setDismissed(true);
          }}
          className="pointer-events-auto absolute inset-x-0 top-0 flex h-1/2 items-end justify-center overflow-hidden bg-[#F8F9FA] will-change-transform dark:bg-[#0A0A0A]"
        >
          <span className="translate-y-1/2 select-none px-4 text-center font-serif text-[clamp(2rem,5vw,4rem)] leading-none font-medium tracking-[-0.04em] text-[#0A0A0A] dark:text-foreground">
            Rithesh&rsquo;s Portfolio
          </span>

          <motion.span
            animate={{ opacity: splitting ? 0 : 1 }}
            transition={{ duration: 0.25 }}
            className="absolute right-6 bottom-4 font-mono text-xs font-medium tracking-widest text-[#4B5563] tabular-nums dark:text-foreground/65 sm:right-10 sm:bottom-6 sm:text-sm"
          >
            {formatted}
          </motion.span>
        </motion.div>

        {/* Center Seam Line */}
        <motion.div
          animate={{ opacity: splitting ? 0 : 1, scaleX: splitting ? 0.96 : 1 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-x-0 top-1/2 z-10 h-px -translate-y-1/2 bg-[rgba(10,10,10,0.12)] dark:bg-white/15"
        />

        {/* Bottom Curtain Half */}
        <motion.div
          initial={{ y: "0%" }}
          animate={{ y: splitting ? "100%" : "0%" }}
          transition={{ duration: 0.8, ease: SPLIT_EASE }}
          className="pointer-events-auto absolute inset-x-0 bottom-0 flex h-1/2 items-start justify-center overflow-hidden bg-[#F8F9FA] will-change-transform dark:bg-[#0A0A0A]"
        >
          <span className="-translate-y-1/2 select-none px-4 text-center font-serif text-[clamp(2rem,5vw,4rem)] leading-none font-medium tracking-[-0.04em] text-[#0A0A0A] dark:text-foreground">
            Rithesh&rsquo;s Portfolio
          </span>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
