"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useEffect, useSyncExternalStore, type ReactNode } from "react";

const SPRING = { damping: 30, stiffness: 120, mass: 0.5 };
const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

function subscribeFinePointer(cb: () => void): () => void {
  const mq = window.matchMedia(FINE_POINTER_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getFinePointerSnapshot(): boolean {
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

export function MistCursor(): ReactNode {
  const reducedMotion = useReducedMotion();
  const finePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    () => false
  );
  const enabled = !reducedMotion && finePointer;

  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const springX = useSpring(x, SPRING);
  const springY = useSpring(y, SPRING);

  useEffect(() => {
    if (!enabled) return;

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
  }, [enabled, x, y]);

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
