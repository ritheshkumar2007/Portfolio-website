"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import type { PointerEvent, ReactNode } from "react";

const SPRING = { stiffness: 350, damping: 22, mass: 0.4 };

export function Magnetic({
  children,
  strength = 0.25,
  maxOffset = 6,
  className,
}: {
  children: ReactNode;
  strength?: number;
  maxOffset?: number;
  className?: string;
}): ReactNode {
  const reducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING);
  const springY = useSpring(y, SPRING);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>): void => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-maxOffset, Math.min(maxOffset, dx * strength)));
    y.set(Math.max(-maxOffset, Math.min(maxOffset, dy * strength)));
  };

  const handlePointerLeave = (): void => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={reducedMotion ? {} : { x: springX, y: springY }}
      className={`inline-flex will-change-transform ${className ?? ""}`}
    >
      {children}
    </motion.div>
  );
}
