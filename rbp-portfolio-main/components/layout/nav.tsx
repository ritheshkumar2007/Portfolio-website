"use client";

import { Moon, Sun } from "lucide-react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { useTheme } from "next-themes";

import { Magnetic } from "@/components/ui/magnetic";

type NavItem = {
  label: string;
  href: string;
  sectionId: string;
};

const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "#home", sectionId: "home" },
  { label: "Projects", href: "#projects", sectionId: "projects" },
  { label: "About", href: "#about", sectionId: "about" },
  { label: "Contact", href: "#contact", sectionId: "contact" },
];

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
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.95 }}
      aria-label={
        mounted
          ? isDark
            ? "Switch to light theme"
            : "Switch to dark theme"
          : "Toggle theme"
      }
      aria-pressed={mounted ? isDark : undefined}
      className="focus-ring relative inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[rgba(10,10,10,0.08)] bg-surface transition-colors hover:bg-surface-subtle dark:border-white/12 dark:bg-background dark:hover:bg-white/10"
    >
      <span aria-hidden="true" className="relative h-4 w-4">
        <Sun
          className={`absolute inset-0 h-4 w-4 text-foreground transition-all duration-300 ${
            mounted && isDark
              ? "rotate-0 scale-100 opacity-100"
              : "-rotate-90 scale-0 opacity-0"
          }`}
        />
        <Moon
          className={`absolute inset-0 h-4 w-4 text-foreground transition-all duration-300 ${
            mounted && !isDark
              ? "rotate-0 scale-100 opacity-100"
              : "rotate-90 scale-0 opacity-0"
          }`}
        />
      </span>
    </motion.button>
  );
}

export function Nav(): ReactNode {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let raf = 0;

    const updateActive = (): void => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActiveIndex(NAV_ITEMS.length - 1);
        return;
      }

      const threshold = window.innerHeight * 0.35;
      let next = 0;
      for (let i = 0; i < NAV_ITEMS.length; i++) {
        const el = document.getElementById(NAV_ITEMS[i]!.sectionId);
        if (el && el.getBoundingClientRect().top <= threshold) {
          next = i;
        }
      }
      setActiveIndex(next);
    };

    const onScroll = (): void => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <motion.nav
      aria-label="Primary navigation"
      initial={reducedMotion ? false : { opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="fixed left-1/2 top-4 z-[100] max-w-[calc(100vw-1rem)] -translate-x-1/2 will-change-transform sm:top-5"
    >
      <LayoutGroup id="primary-nav">
        <div className="flex items-center gap-0.5 rounded-full border border-[rgba(10,10,10,0.08)] bg-[rgba(255,255,255,0.86)] p-1 shadow-[0_8px_24px_-6px_rgba(10,10,10,0.08)] backdrop-blur-md dark:border-white/12 dark:bg-background/80 dark:shadow-sm dark:supports-[backdrop-filter]:bg-background/75 sm:gap-1 sm:p-1.5">
          <ul className="relative flex items-center gap-0.5 sm:gap-1">
            {NAV_ITEMS.map((item, index) => {
              const isActive = index === activeIndex;
              return (
                <li key={item.href} className="relative">
                  <Magnetic strength={0.18}>
                    <a
                      href={item.href}
                      onClick={() => setActiveIndex(index)}
                      aria-current={isActive ? "location" : undefined}
                      className="focus-ring relative inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-full px-2.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-300 sm:px-4 sm:text-sm"
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeNav"
                          aria-hidden="true"
                          transition={
                            reducedMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 380, damping: 32 }
                          }
                          className="absolute inset-0 rounded-full bg-[#F1F3F5] ring-1 ring-[rgba(10,10,10,0.08)] dark:bg-foreground/10 dark:ring-white/10"
                        />
                      )}
                      <span
                        className={
                          isActive
                            ? "relative z-10 text-foreground"
                            : "relative z-10 text-muted-foreground hover:text-foreground"
                        }
                      >
                        {item.label}
                      </span>
                    </a>
                  </Magnetic>
                </li>
              );
            })}
          </ul>
          <NavThemeToggle />
        </div>
      </LayoutGroup>
    </motion.nav>
  );
}
