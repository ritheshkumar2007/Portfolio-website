"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

const SPRING = { damping: 30, stiffness: 120, mass: 0.5 };

export function MistCursor(): ReactNode {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const springX = useSpring(x, SPRING);
  const springY = useSpring(y, SPRING);

  useEffect(() => {
    if (reducedMotion) {
      setEnabled(false);
      return;
    }

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    const handlePointerMove = (e: PointerEvent): void => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX - 200);
      y.set(e.clientY - 200);
    };

    const handlePointerLeave = (): void => {
      x.set(-400);
      y.set(-400);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener(
        "pointerleave",
        handlePointerLeave,
      );
    };
  }, [reducedMotion, x, y]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
    >
      <motion.div
        style={{ x: springX, y: springY }}
        className="h-[400px] w-[400px] rounded-full opacity-[0.07] blur-3xl will-change-transform bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(209,213,219,0.45)_38%,transparent_72%)]"
      />
    </div>
  );
}
