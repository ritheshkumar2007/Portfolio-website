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
      className="focus-ring hover:bg-surface-subtle dark:bg-background/80 relative inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[rgba(10,10,10,0.08)] bg-[rgba(255,255,255,0.85)] shadow-[0_6px_20px_-6px_rgba(10,10,10,0.08)] backdrop-blur-md transition-colors dark:border-white/12 dark:hover:bg-white/10"
    >
      <motion.span
        aria-hidden="true"
        animate={reducedMotion ? {} : { rotate: mounted && isDark ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 240, damping: 18 }}
        className="relative h-4 w-4 will-change-transform"
      >
        <Sun
          className={`text-foreground absolute inset-0 h-4 w-4 transition-opacity duration-200 ${
            mounted && isDark ? "scale-100 opacity-100" : "scale-75 opacity-0"
          }`}
        />
        <Moon
          className={`text-foreground absolute inset-0 h-4 w-4 transition-opacity duration-200 ${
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
    <motion.header
      initial={reducedMotion ? false : { opacity: 0, y: -14 }}
      animate={navActive ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
      transition={{
        duration: 0.7,
        delay: reducedMotion ? 0 : 0.12,
        ease: EASE,
      }}
      className="absolute top-3 left-1/2 z-[100] w-[calc(100%-1rem)] max-w-[1320px] -translate-x-1/2 will-change-transform sm:top-5 sm:w-[calc(100%-3rem)]"
    >
      <nav
        aria-label="Main navigation"
        className="border-foreground/10 bg-background/80 flex min-h-14 items-center justify-between gap-3 rounded-2xl border px-4 py-2 shadow-[0_12px_40px_-24px_rgba(10,10,10,0.3)] backdrop-blur-xl max-[380px]:flex-wrap max-[380px]:gap-1 max-[380px]:px-2 max-[380px]:py-2 sm:min-h-16 sm:gap-5 sm:px-6 sm:py-3"
      >
        <a
          href="#home"
          className="focus-ring font-script text-foreground shrink-0 text-[1.75rem] leading-none font-bold tracking-normal sm:text-3xl"
        >
          Rithesh
        </a>

        <div className="flex min-w-0 items-center justify-center gap-3 max-[380px]:order-3 max-[380px]:w-full max-[380px]:justify-between max-[380px]:gap-1 sm:gap-5 lg:gap-8">
          {[
            { label: "Home", href: "#home" },
            { label: "Projects", href: "#projects" },
            { label: "Skills", href: "#skills" },
            { label: "About", href: "#about" },
            { label: "Contact", href: "#contact" },
          ].map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="focus-ring text-foreground/65 hover:text-foreground font-sans text-[10px] font-medium tracking-[0.14em] whitespace-nowrap uppercase transition-colors max-sm:text-[9px] max-sm:tracking-[0.04em] sm:text-xs sm:tracking-[0.16em] md:text-sm lg:text-base lg:tracking-[0.2em]"
            >
              {label}
            </a>
          ))}
        </div>

        <Magnetic
          strength={0.15}
          maxOffset={3}
          className="max-[380px]:order-2 max-[380px]:ml-auto"
        >
          <div className="max-[360px]:order-2 max-[360px]:scale-90">
            <NavThemeToggle />
          </div>
        </Magnetic>
      </nav>
    </motion.header>
  );
}
