"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef, type PointerEvent, type ReactNode } from "react";

import { HeroCtas } from "./hero-ctas";
import { PortraitMorph } from "./portrait-morph";

const PORTRAIT_SRC = "/rithesh.webp";
const PORTRAIT_HOVER_SRC = "/rithesh_wave.webp";
const EASE = [0.22, 1, 0.36, 1] as const;
const TILT_SPRING = { stiffness: 220, damping: 24, mass: 0.6 };

const HEADLINE_LINES = [
  ["Full", "Stack", "&"],
  ["UI", "Designer"],
] as const;

const SUBTITLE_WORDS =
  "Computer Science student building scalable web applications, clean interfaces, and cloud-ready systems.".split(
    " ",
  );

function MaskedWord({
  text,
  delay,
  reducedMotion,
  className,
}: {
  text: string;
  delay: number;
  reducedMotion: boolean | null;
  className?: string;
}): ReactNode {
  return (
    <span className="inline-block overflow-hidden align-bottom">
      <motion.span
        initial={reducedMotion ? false : { y: "100%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ duration: 0.65, delay, ease: EASE }}
        className={`inline-block will-change-transform ${className ?? ""}`}
      >
        {text}
      </motion.span>
    </span>
  );
}

export function Hero(): ReactNode {
  const heroRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.2]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -60]);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const springTiltX = useSpring(tiltX, TILT_SPRING);
  const springTiltY = useSpring(tiltY, TILT_SPRING);

  const handlePortraitMove = (e: PointerEvent<HTMLDivElement>): void => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    tiltX.set(-ny * 12);
    tiltY.set(nx * 12);
  };

  const handlePortraitLeave = (): void => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <section id="home" ref={heroRef} className="relative w-full">
      <motion.div
        style={reducedMotion ? {} : { opacity, scale, y }}
        className="mx-auto w-full max-w-[1080px] px-4 pt-8 pb-6 will-change-transform sm:px-6 sm:pt-14 sm:pb-8 lg:px-8"
      >
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-8">
          <div className="flex flex-col gap-4">
            <p className="text-[20px] leading-tight tracking-tight font-medium text-foreground">
              <MaskedWord text="Hey" delay={0.0} reducedMotion={reducedMotion} />
              <motion.span
                aria-hidden="true"
                initial={reducedMotion ? false : { rotate: 0 }}
                animate={
                  reducedMotion
                    ? { rotate: 0 }
                    : { rotate: [0, 18, -10, 18, -8, 0] }
                }
                transition={{ duration: 1.4, delay: 0.3, ease: "easeInOut" }}
                style={{ transformOrigin: "70% 70%" }}
                className="mx-0.5 inline-block will-change-transform"
              >
                👋
              </motion.span>
              <MaskedWord
                text=", I’m Rithesh"
                delay={0.06}
                reducedMotion={reducedMotion}
              />
            </p>

            <h1 className="text-[2.25rem] font-medium leading-[1.05] tracking-tight text-foreground sm:text-[3rem] lg:text-[3.65rem]">
              {HEADLINE_LINES.map((words, lineIndex) => (
                <span key={lineIndex} className="block sm:whitespace-nowrap">
                  {words.map((word, wordIndex) => (
                    <span key={word}>
                      <MaskedWord
                        text={word}
                        delay={0.08 + (lineIndex * 3 + wordIndex) * 0.055}
                        reducedMotion={reducedMotion}
                      />
                      {wordIndex < words.length - 1 ? " " : ""}
                    </span>
                  ))}
                </span>
              ))}
            </h1>

            <p className="max-w-[34ch] text-[18px] leading-[1.45] tracking-tight text-foreground/65 sm:text-[22px] sm:leading-[1.4]">
              {SUBTITLE_WORDS.map((word, i) => (
                <span key={`${word}-${i}`}>
                  <MaskedWord
                    text={word}
                    delay={0.16 + i * 0.02}
                    reducedMotion={reducedMotion}
                  />
                  {i < SUBTITLE_WORDS.length - 1 ? " " : ""}
                </span>
              ))}
            </p>

            <HeroCtas />
          </div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.16, ease: EASE }}
            className="relative flex justify-stretch will-change-transform md:justify-end"
          >
            <div className="relative aspect-square w-full md:max-w-105">
              {!reducedMotion && (
                <motion.div
                  aria-hidden="true"
                  animate={{
                    opacity: [0.35, 0.65, 0.35],
                    scale: [0.95, 1.03, 0.95],
                  }}
                  transition={{
                    duration: 5.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute -inset-4 -z-10 rounded-[2.75rem] bg-[radial-gradient(circle,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.03)_45%,transparent_72%)] blur-2xl will-change-transform"
                />
              )}

              <motion.div
                onPointerMove={handlePortraitMove}
                onPointerLeave={handlePortraitLeave}
                style={
                  reducedMotion
                    ? {}
                    : {
                        rotateX: springTiltX,
                        rotateY: springTiltY,
                        transformPerspective: 900,
                      }
                }
                className="relative h-full w-full overflow-hidden rounded-4xl border border-foreground/8 bg-background p-1.5 shadow-sm will-change-transform"
              >
                <div className="relative h-full w-full overflow-hidden rounded-[1.6rem]">
                  <PortraitMorph
                    srcA={PORTRAIT_SRC}
                    srcB={PORTRAIT_HOVER_SRC}
                    alt="Rithesh Kumar portrait"
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
