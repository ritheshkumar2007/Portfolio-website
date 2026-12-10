"use client";

import { ReducedMotionProvider } from "@/lib/motion";
import { CurtainProvider } from "@/components/layout/curtain-context";
import { MagneticCursor } from "@/components/layout/magnetic-cursor";
import { ScrollProgressBar } from "@/components/layout/scroll-progress";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { SplitCurtain } from "@/components/layout/split-curtain";
import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";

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
          <SplitCurtain />
          <ScrollProgressBar />
          <SmoothScroll>{children}</SmoothScroll>
          <MagneticCursor />
        </CurtainProvider>
      </ReducedMotionProvider>
    </ThemeProvider>
  );
}
