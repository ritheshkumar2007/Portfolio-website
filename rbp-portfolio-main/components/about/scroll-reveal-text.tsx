"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef, type ReactNode } from "react";

type WordSpec = {
  text: string;
  highlight?: boolean;
};

const WORDS: readonly WordSpec[] = [
  { text: "I" },
  { text: "build" },
  { text: "scalable,", highlight: true },
  { text: "end-to-end", highlight: true },
  { text: "web" },
  { text: "applications" },
  { text: "—", highlight: true },
  { text: "combining" },
  { text: "clean" },
  { text: "UI" },
  { text: "design", highlight: true },
  { text: "in" },
  { text: "Figma,", highlight: true },
  { text: "modern" },
  { text: "React", highlight: true },
  { text: "and" },
  { text: "Angular", highlight: true },
  { text: "frontends," },
  { text: "reliable" },
  { text: "Node.js", highlight: true },
  { text: "APIs,", highlight: true },
  { text: "and" },
  { text: "Docker,", highlight: true },
  { text: "Kubernetes,", highlight: true },
  { text: "and" },
  { text: "AWS", highlight: true },
  { text: "cloud" },
  { text: "workflows." },
];

function ManifestoWord({
  word,
  index,
  total,
  progress,
  reducedMotion,
}: {
  word: WordSpec;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reducedMotion: boolean | null;
}): ReactNode {
  const span = 0.85 / total;
  const start = 0.05 + index * span;
  const end = Math.min(1, start + span * 1.8);
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const y = useTransform(progress, [start, end], [10, 0]);

  return (
    <motion.span
      style={reducedMotion ? { opacity: 1, y: 0 } : { opacity, y }}
      className={`inline-block will-change-transform ${
        word.highlight ? "text-[#00ff88]" : "text-foreground"
      }`}
    >
      {word.text}
    </motion.span>
  );
}

export function ScrollRevealText(): ReactNode {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      aria-label="Engineering manifesto"
      ref={containerRef}
      className="relative h-[240vh] w-full"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center px-6 sm:px-10">
        <p className="flex max-w-[30ch] flex-wrap justify-center gap-x-[0.28em] gap-y-[0.12em] text-center font-serif text-[1.75rem] font-medium leading-[1.3] tracking-tight sm:text-[2.35rem] lg:text-[2.85rem]">
          {WORDS.map((word, index) => (
            <ManifestoWord
              key={`${index}-${word.text}`}
              word={word}
              index={index}
              total={WORDS.length}
              progress={scrollYProgress}
              reducedMotion={reducedMotion}
            />
          ))}
        </p>
      </div>
    </section>
  );
}
