"use client";

import { Moon, Sun } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";
import { useSyncExternalStore, type ReactNode } from "react";

import { useCurtain } from "@/components/layout/curtain-context";
import { Magnetic } from "@/components/ui/magnetic";

const EASE = [0.22, 1, 0.36, 1] as const;

function useIsMounted(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

function NavThemeToggle(): ReactNode {
  const mounted = useIsMounted();
  const reducedMotion = useReducedMotion();
  const { setTheme, resolvedTheme } = useTheme();
  const isDark = mounted && resolvedTheme === "dark";

  const toggleTheme = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const next = isDark ? "light" : "dark";

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const supportsViewTransitions =
      typeof document !== "undefined" &&
      typeof document.startViewTransition === "function";

    if (!supportsViewTransitions || prefersReducedMotion) {
      setTheme(next);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(cx, window.innerWidth - cx),
      Math.max(cy, window.innerHeight - cy)
    );

    const root = document.documentElement;
    root.style.setProperty("--theme-cx", `${cx}px`);
    root.style.setProperty("--theme-cy", `${cy}px`);
    root.style.setProperty("--theme-r", `${radius}px`);
    root.dataset.themeAnim = "1";

    const transition = document.startViewTransition(() => {
      setTheme(next);
    });

    transition.finished.finally(() => {
      delete root.dataset.themeAnim;
    });
  };

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      whileHover={reducedMotion ? {} : { scale: 1.06 }}
      whileTap={reducedMotion ? {} : { scale: 0.94 }}
      aria-label={
        mounted
          ? isDark
            ? "Switch to light theme"
            : "Switch to dark theme"
          : "Toggle theme"
      }
      aria-pressed={mounted ? isDark : undefined}
      className="focus-ring relative inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[rgba(10,10,10,0.08)] bg-[rgba(255,255,255,0.85)] shadow-[0_6px_20px_-6px_rgba(10,10,10,0.08)] backdrop-blur-md transition-colors hover:bg-surface-subtle dark:border-white/12 dark:bg-background/80 dark:hover:bg-white/10"
    >
      <motion.span
        aria-hidden="true"
        animate={reducedMotion ? {} : { rotate: mounted && isDark ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 240, damping: 18 }}
        className="relative h-4 w-4 will-change-transform"
      >
        <Sun
          className={`absolute inset-0 h-4 w-4 text-foreground transition-opacity duration-200 ${
            mounted && isDark ? "scale-100 opacity-100" : "scale-75 opacity-0"
          }`}
        />
        <Moon
          className={`absolute inset-0 h-4 w-4 text-foreground transition-opacity duration-200 ${
            mounted && !isDark ? "scale-100 opacity-100" : "scale-75 opacity-0"
          }`}
        />
      </motion.span>
    </motion.button>
  );
}

export function Nav(): ReactNode {
  const reducedMotion = useReducedMotion();
  const { curtainOpened } = useCurtain();
  const navActive = Boolean(reducedMotion || curtainOpened);

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: -14 }}
      animate={navActive ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
      transition={{
        duration: 0.7,
        delay: reducedMotion ? 0 : 0.12,
        ease: EASE,
      }}
      className="fixed top-4 right-4 z-[100] will-change-transform sm:top-6 sm:right-8"
    >
      <Magnetic strength={0.2} maxOffset={5}>
        <NavThemeToggle />
      </Magnetic>
    </motion.div>
  );
}
