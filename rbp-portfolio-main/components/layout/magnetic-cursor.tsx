"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";

type CursorMode = "default" | "project" | "drag";

const CURSOR_SPRING = { stiffness: 400, damping: 28, mass: 0.35 };
const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

function subscribeFinePointer(cb: () => void): () => void {
  const mq = window.matchMedia(FINE_POINTER_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getFinePointerSnapshot(): boolean {
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

export function MagneticCursor(): ReactNode {
  const reducedMotion = useReducedMotion();
  const finePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    () => false
  );
  const enabled = !reducedMotion && finePointer;

  const [mode, setMode] = useState<CursorMode>("default");
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const x = useSpring(mouseX, CURSOR_SPRING);
  const y = useSpring(mouseY, CURSOR_SPRING);

  useEffect(() => {
    if (!enabled) return;

    const handlePointerMove = (e: PointerEvent): void => {
      if (e.pointerType !== "mouse") return;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target =
        e.target instanceof Element
          ? e.target.closest<HTMLElement>("[data-cursor]")
          : null;
      const nextMode = (target?.dataset.cursor as CursorMode | undefined) ?? "default";
      setMode((prev) => (prev === nextMode ? prev : nextMode));
    };

    const handlePointerLeave = (): void => {
      setVisible(false);
      setMode("default");
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener(
        "pointerleave",
        handlePointerLeave
      );
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const width = mode === "project" ? 88 : mode === "drag" ? 72 : 10;
  const height = mode === "default" ? 10 : 32;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x,
        y,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        width,
        height,
        opacity: visible ? 1 : 0,
      }}
      transition={{
        width: { type: "spring", stiffness: 360, damping: 28 },
        height: { type: "spring", stiffness: 360, damping: 28 },
        opacity: { duration: 0.18 },
      }}
      className={`pointer-events-none fixed top-0 left-0 z-[9999] flex items-center justify-center rounded-full will-change-transform ${
        mode === "default"
          ? "bg-white mix-blend-difference"
          : "border border-[rgba(10,10,10,0.12)] bg-[rgba(255,255,255,0.85)] text-[#0A0A0A] shadow-[0_8px_24px_rgba(10,10,10,0.12)] backdrop-blur-md dark:border-white/25 dark:bg-white/90 dark:text-neutral-950"
      }`}
    >
      <AnimatePresence mode="wait">
        {mode === "project" ? (
          <motion.span
            key="view"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.14 }}
            className="text-[11px] font-semibold tracking-[0.12em] whitespace-nowrap"
          >
            VIEW &rarr;
          </motion.span>
        ) : mode === "drag" ? (
          <motion.span
            key="drag"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.14 }}
            className="text-[11px] font-semibold tracking-[0.12em] whitespace-nowrap"
          >
            DRAG
          </motion.span>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}
