"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useTheme } from "next-themes";
import {
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent,
  type ReactNode,
} from "react";

import { useCurtain } from "@/components/layout/curtain-context";
import { HeroCtas } from "./hero-ctas";
import { PortraitMorph } from "./portrait-morph";

const DARK_PORTRAIT_SRC = "/rithesh.webp";
const DARK_PORTRAIT_HOVER_SRC = "/rithesh_wave.webp";
const LIGHT_PORTRAIT_SRC = "/rithesh-light.webp";
const SLAM_EASE = [0.22, 1, 0.36, 1] as const;
const CURTAIN_EASE = [0.76, 0, 0.24, 1] as const;
const TILT_SPRING = { stiffness: 220, damping: 24, mass: 0.6 };

function useIsMounted(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

const HEADLINE_LINES = ["Full Stack &", "UI Designer"] as const;

const SUBTITLE_WORDS =
  "Computer Science student building scalable web applications, clean interfaces, and cloud-ready systems.".split(
    " ",
  );

function LineSlam({
  children,
  delay,
  active,
  reducedMotion,
}: {
  children: ReactNode;
  delay: number;
  active: boolean;
  reducedMotion: boolean | null;
}): ReactNode {
  return (
    <span className="block overflow-hidden">
      <motion.span
        initial={
          reducedMotion ? false : { y: "100%", rotate: 3, opacity: 0 }
        }
        animate={
          reducedMotion || active
            ? { y: "0%", rotate: 0, opacity: 1 }
            : { y: "100%", rotate: 3, opacity: 0 }
        }
        transition={{ duration: 0.75, delay, ease: SLAM_EASE }}
        style={{ transformOrigin: "left bottom" }}
        className="inline-block will-change-transform"
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero(): ReactNode {
  const heroRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const { curtainOpened } = useCurtain();
  const mounted = useIsMounted();
  const { resolvedTheme } = useTheme();
  const isDark = mounted && resolvedTheme === "dark";
  const active = Boolean(reducedMotion || curtainOpened);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const scrollOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.25]);
  const scrollTextY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, -56]);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);
  const [sheenVisible, setSheenVisible] = useState(false);

  const springTiltX = useSpring(tiltX, TILT_SPRING);
  const springTiltY = useSpring(tiltY, TILT_SPRING);
  const springSheenX = useSpring(sheenX, TILT_SPRING);
  const springSheenY = useSpring(sheenY, TILT_SPRING);

  const lightSheenGradient = useMotionTemplate`radial-gradient(280px circle at ${springSheenX}% ${springSheenY}%, rgba(255, 255, 255, 0.55), transparent 65%)`;
  const darkSheenGradient = useMotionTemplate`radial-gradient(280px circle at ${springSheenX}% ${springSheenY}%, rgba(255, 255, 255, 0.16), transparent 65%)`;

  const handlePortraitMove = (e: PointerEvent<HTMLDivElement>): void => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    tiltX.set(-(py - 0.5) * 14);
    tiltY.set((px - 0.5) * 14);
    sheenX.set(px * 100);
    sheenY.set(py * 100);
    setSheenVisible(true);
  };

  const handlePortraitLeave = (): void => {
    tiltX.set(0);
    tiltY.set(0);
    setSheenVisible(false);
  };

  return (
    <section id="home" ref={heroRef} className="relative w-full overflow-x-clip">
      <motion.div
        initial={reducedMotion ? false : { scale: 1.08 }}
        animate={active ? { scale: 1 } : { scale: 1.08 }}
        transition={{ duration: 0.85, ease: CURTAIN_EASE }}
        className="mx-auto w-full max-w-[1080px] px-4 pt-8 pb-6 will-change-transform sm:px-6 sm:pt-14 sm:pb-8 lg:px-8"
      >
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-8">
          <motion.div
            style={reducedMotion ? {} : { opacity: scrollOpacity, y: scrollTextY }}
            className="flex flex-col gap-4 will-change-transform"
          >
            <p className="text-[20px] leading-tight tracking-tight font-medium text-foreground">
              <LineSlam delay={0.05} active={active} reducedMotion={reducedMotion}>
                <span>
                  Hey
                  <motion.span
                    aria-hidden="true"
                    initial={reducedMotion ? false : { rotate: 0 }}
                    animate={
                      active && !reducedMotion
                        ? { rotate: [0, 18, -10, 18, -8, 0] }
                        : { rotate: 0 }
                    }
                    transition={{ duration: 1.4, delay: 0.35, ease: "easeInOut" }}
                    style={{ transformOrigin: "70% 70%" }}
                    className="mx-1 inline-block will-change-transform"
                  >
                    👋
                  </motion.span>
                  , I&rsquo;m Rithesh
                </span>
              </LineSlam>
            </p>

            <h1 className="text-[2.25rem] font-medium leading-[1.08] tracking-tight text-foreground sm:text-[3rem] lg:text-[3.65rem]">
              {HEADLINE_LINES.map((line, idx) => (
                <LineSlam
                  key={line}
                  delay={0.12 + idx * 0.08}
                  active={active}
                  reducedMotion={reducedMotion}
                >
                  <span className="sm:whitespace-nowrap">{line}</span>
                </LineSlam>
              ))}
            </h1>

            <p className="max-w-[34ch] text-[18px] leading-[1.45] tracking-tight text-muted-foreground sm:text-[22px] sm:leading-[1.4]">
              {SUBTITLE_WORDS.map((word, i) => (
                <span key={`${word}-${i}`}>
                  <span className="inline-block overflow-hidden align-bottom">
                    <motion.span
                      initial={
                        reducedMotion ? false : { y: "100%", opacity: 0 }
                      }
                      animate={
                        active
                          ? { y: "0%", opacity: 1 }
                          : { y: "100%", opacity: 0 }
                      }
                      transition={{
                        duration: 0.6,
                        delay: reducedMotion ? 0 : 0.24 + i * 0.018,
                        ease: SLAM_EASE,
                      }}
                      className="inline-block will-change-transform"
                    >
                      {word}
                    </motion.span>
                  </span>
                  {i < SUBTITLE_WORDS.length - 1 ? " " : ""}
                </span>
              ))}
            </p>

            <HeroCtas />
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={
              active ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }
            }
            transition={{ duration: 0.85, delay: 0.16, ease: SLAM_EASE }}
            style={reducedMotion ? {} : { y: portraitParallaxY }}
            className="relative flex justify-stretch will-change-transform md:justify-end"
          >
            <div className="relative aspect-square w-full md:max-w-105">
              {!reducedMotion && (
                <motion.div
                  aria-hidden="true"
                  animate={{
                    opacity: [0.35, 0.65, 0.35],
                    scale: [0.96, 1.04, 0.96],
                  }}
                  transition={{
                    duration: 5.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute -inset-4 -z-10 rounded-[2.75rem] bg-[radial-gradient(circle,rgba(10,10,10,0.06)_0%,rgba(10,10,10,0.02)_45%,transparent_72%)] blur-2xl will-change-transform dark:bg-[radial-gradient(circle,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.03)_45%,transparent_72%)]"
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
                className="relative h-full w-full overflow-hidden rounded-4xl border border-[rgba(10,10,10,0.08)] bg-[#F8F9FA] p-1.5 shadow-[0_20px_40px_-15px_rgba(10,10,10,0.12)] will-change-transform dark:border-foreground/10 dark:bg-[#0A0A0A] dark:shadow-sm"
              >
                <div className="relative h-full w-full overflow-hidden rounded-[1.6rem] bg-[linear-gradient(160deg,#F8F9FA_0%,#EEF0F3_100%)] dark:bg-[#0A0A0A]">
                  {mounted ? (
                    <PortraitMorph
                      key={isDark ? "dark" : "light"}
                      srcA={isDark ? DARK_PORTRAIT_SRC : LIGHT_PORTRAIT_SRC}
                      srcB={isDark ? DARK_PORTRAIT_HOVER_SRC : LIGHT_PORTRAIT_SRC}
                      grayscale={isDark}
                      alt="Rithesh Kumar portrait"
                    />
                  ) : (
                    <>
                      {/* CSS theme fallback avoids portrait flash before hydration */}
                      <img
                        src={LIGHT_PORTRAIT_SRC}
                        alt="Rithesh Kumar portrait"
                        draggable={false}
                        className="block h-full w-full select-none object-cover dark:hidden"
                      />
                      <img
                        src={DARK_PORTRAIT_SRC}
                        alt="Rithesh Kumar portrait"
                        draggable={false}
                        className="hidden h-full w-full select-none object-cover grayscale dark:block"
                      />
                    </>
                  )}
                  {!reducedMotion && (
                    <motion.div
                      aria-hidden="true"
                      animate={{ opacity: sheenVisible ? 1 : 0 }}
                      transition={{ duration: 0.25 }}
                      style={{
                        background: isDark
                          ? darkSheenGradient
                          : lightSheenGradient,
                      }}
                      className={`pointer-events-none absolute inset-0 z-10 ${
                        isDark ? "mix-blend-overlay" : "mix-blend-soft-light"
                      }`}
                    />
                  )}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
