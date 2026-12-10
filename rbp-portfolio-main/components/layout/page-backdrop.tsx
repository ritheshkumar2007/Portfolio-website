"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useEffect, type ReactNode } from "react";

import { ShaderFlow } from "../shaders/shader-flow";

const AURORA_SPRING = { damping: 30, stiffness: 90, mass: 0.8 };

export function PageBackdrop(): ReactNode {
  const reducedMotion = useReducedMotion();

  const shiftX = useMotionValue(0);
  const shiftY = useMotionValue(0);
  const tilt = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(25);

  const springX = useSpring(shiftX, AURORA_SPRING);
  const springY = useSpring(shiftY, AURORA_SPRING);
  const springTilt = useSpring(tilt, AURORA_SPRING);
  const springGlowX = useSpring(glowX, AURORA_SPRING);
  const springGlowY = useSpring(glowY, AURORA_SPRING);

  const silkSheen = useMotionTemplate`radial-gradient(620px circle at ${springGlowX}% ${springGlowY}%, rgba(255, 255, 255, 0.08), rgba(209, 213, 219, 0.03) 42%, transparent 72%)`;

  useEffect(() => {
    if (reducedMotion) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    const handleMouseMove = (e: MouseEvent): void => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      shiftX.set(nx * 36);
      shiftY.set(ny * 22);
      tilt.set(nx * 1.6);
      glowX.set((e.clientX / window.innerWidth) * 100);
      glowY.set(Math.min(100, Math.max(0, (e.clientY / 900) * 100)));
    };

    const handleMouseLeave = (): void => {
      shiftX.set(0);
      shiftY.set(0);
      tilt.set(0);
      glowX.set(50);
      glowY.set(25);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.documentElement.removeEventListener(
        "mouseleave",
        handleMouseLeave,
      );
    };
  }, [glowX, glowY, reducedMotion, shiftX, shiftY, tilt]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-225 overflow-hidden"
    >
      <motion.div
        style={
          reducedMotion
            ? {}
            : { x: springX, y: springY, rotate: springTilt, scale: 1.06 }
        }
        className="absolute inset-0 opacity-35 will-change-transform md:opacity-45 dark:opacity-50 dark:md:opacity-100"
      >
        <ShaderFlow brightness={3} iterations={10} flowSpeed={[0, 0.1]} />
      </motion.div>

      {!reducedMotion && (
        <motion.div
          style={{ background: silkSheen }}
          className="hidden dark:block absolute inset-0"
        />
      )}
    </div>
  );
}
