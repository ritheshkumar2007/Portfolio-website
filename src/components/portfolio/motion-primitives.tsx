"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import type { PointerEvent as ReactPointerEvent, ReactNode } from "react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

function useFinePointer() {
  const [hasFinePointer, setHasFinePointer] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setHasFinePointer(query.matches);

    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return hasFinePointer;
}

export function CursorSpotlight() {
  const pointerX = useMotionValue(-1000);
  const pointerY = useMotionValue(-1000);
  const x = useSpring(pointerX, { stiffness: 90, damping: 24, mass: 0.6 });
  const y = useSpring(pointerY, { stiffness: 90, damping: 24, mass: 0.6 });
  const reducedMotion = useReducedMotion();
  const hasFinePointer = useFinePointer();
  const enabled = hasFinePointer && !reducedMotion;

  useEffect(() => {
    if (!enabled) return;

    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
    };

    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [enabled, pointerX, pointerY]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="cursor-spotlight-layer">
      <motion.div className="cursor-spotlight" style={{ x, y }} />
    </div>
  );
}

type MagneticProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

export function Magnetic({
  children,
  className,
  strength = 0.16,
}: MagneticProps) {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 260, damping: 18, mass: 0.35 });
  const y = useSpring(pointerY, { stiffness: 260, damping: 18, mass: 0.35 });
  const reducedMotion = useReducedMotion();
  const hasFinePointer = useFinePointer();

  function move(event: ReactPointerEvent<HTMLDivElement>) {
    if (!hasFinePointer || reducedMotion || event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - (bounds.left + bounds.width / 2)) * strength);
    pointerY.set((event.clientY - (bounds.top + bounds.height / 2)) * strength);
  }

  function reset() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <motion.div
      className={cn("magnetic-target", className)}
      onPointerMove={move}
      onPointerLeave={reset}
      style={{ x, y }}
    >
      {children}
    </motion.div>
  );
}

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

export function TiltCard({
  children,
  className,
  strength = 8,
}: TiltCardProps) {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);
  const rotateX = useSpring(pointerX, {
    stiffness: 180,
    damping: 22,
    mass: 0.45,
  });
  const rotateY = useSpring(pointerY, {
    stiffness: 180,
    damping: 22,
    mass: 0.45,
  });
  const glow = useMotionTemplate`radial-gradient(420px circle at ${spotX}px ${spotY}px, rgba(201, 255, 99, 0.13), transparent 72%)`;
  const reducedMotion = useReducedMotion();
  const hasFinePointer = useFinePointer();
  const [isActive, setIsActive] = useState(false);

  function move(event: ReactPointerEvent<HTMLDivElement>) {
    if (!hasFinePointer || reducedMotion || event.pointerType === "touch") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const localX = event.clientX - bounds.left;
    const localY = event.clientY - bounds.top;
    const progressX = localX / bounds.width;
    const progressY = localY / bounds.height;

    pointerX.set((0.5 - progressY) * strength);
    pointerY.set((progressX - 0.5) * strength);
    spotX.set(localX);
    spotY.set(localY);
    setIsActive(true);
  }

  function reset() {
    pointerX.set(0);
    pointerY.set(0);
    setIsActive(false);
  }

  return (
    <motion.div
      className={cn("tilt-card", className)}
      onPointerMove={move}
      onPointerLeave={reset}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1100,
        transformStyle: "preserve-3d",
      }}
    >
      <motion.div
        aria-hidden="true"
        className="tilt-card-glow"
        animate={{ opacity: isActive ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        style={{ background: glow }}
      />
      {children}
    </motion.div>
  );
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -64px 0px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function HoverLift({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.span
      className="hover-lift"
      whileHover={reducedMotion ? undefined : { y: -3, scale: 1.035 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
    >
      {children}
    </motion.span>
  );
}
