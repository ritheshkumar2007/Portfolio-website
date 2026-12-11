"use client";

import { LayoutGroup } from "motion/react";
import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";

import { CurtainProvider } from "@/components/layout/curtain-context";
import { KineticIntro } from "@/components/layout/kinetic-intro";
import { MagneticCursor } from "@/components/layout/magnetic-cursor";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { ReducedMotionProvider } from "@/lib/motion";

export function Providers({ children }: { children: ReactNode }): ReactNode {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <ReducedMotionProvider>
        <CurtainProvider>
          <LayoutGroup id="hero-intro-sequence">
            <KineticIntro />
            <SmoothScroll>{children}</SmoothScroll>
            <MagneticCursor />
          </LayoutGroup>
        </CurtainProvider>
      </ReducedMotionProvider>
    </ThemeProvider>
  );
}
