"use client";

import { ReducedMotionProvider } from "@/lib/motion";
import { MistCursor } from "@/components/layout/mist-cursor";
import { ScrollProgressBar } from "@/components/layout/scroll-progress";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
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
        <ScrollProgressBar />
        <SmoothScroll>{children}</SmoothScroll>
        <MistCursor />
      </ReducedMotionProvider>
    </ThemeProvider>
  );
}
