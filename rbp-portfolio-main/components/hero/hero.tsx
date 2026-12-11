"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useTheme } from "next-themes";
import Image from "next/image";
import {
  useEffect,
  useRef,
  useSyncExternalStore,
  type PointerEvent,
  type ReactNode,
} from "react";

import { useCurtain } from "@/components/layout/curtain-context";
import { HeroCtas } from "./hero-ctas";
import { WavingHand } from "./waving-hand";

const DARK_CUTOUT_PORTRAIT = "/rithesh-dark-cutout.png";
const LIGHT_CUTOUT_PORTRAIT = "/rithesh-light-cutout.png";
const FILM_GRAIN_URI =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";
const EASE = [0.22, 1, 0.36, 1] as const;
const HAND_GLIDE_SPRING = { stiffness: 155, damping: 23, mass: 0.95 } as const;
const TILT_SPRING = { stiffness: 220, damping: 24, mass: 0.6 };

function useIsMounted(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

const HEADLINE_LINES = ["Full Stack Developer", "& DevOps Engineer"] as const;

const SUBTITLE_TEXT =
  "Computer Science student building scalable web applications, clean interfaces, and cloud-ready systems.";

function SoftReveal({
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
    <motion.span
      initial={
        reducedMotion
          ? false
          : { y: 18, opacity: 0, filter: "blur(4px)" }
      }
      animate={
        reducedMotion || active
          ? { y: 0, opacity: 1, filter: "blur(0px)" }
          : { y: 18, opacity: 0, filter: "blur(4px)" }
      }
      transition={{ duration: 0.7, delay, ease: EASE }}
      className="block will-change-transform"
    >
      {children}
    </motion.span>
  );
}

export function Hero(): ReactNode {
  const heroRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const { introStage, curtainOpened, setCurtainOpened } = useCurtain();
  const mounted = useIsMounted();
  const { resolvedTheme } = useTheme();
  const isDark = mounted && resolvedTheme === "dark";
  const heroHandMounted = Boolean(reducedMotion || introStage === "act3");
  const active = Boolean(reducedMotion || curtainOpened);

  // Fallback timer ensures Act 3 cascades right as the soft spring docks the hand
  useEffect(() => {
    if (reducedMotion || introStage !== "act3" || curtainOpened) return;
    const timer = window.setTimeout(() => {
      setCurtainOpened(true);
    }, 540);
    return () => window.clearTimeout(timer);
  }, [curtainOpened, introStage, reducedMotion, setCurtainOpened]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const scrollOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.25]);
  const scrollTextY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, -56]);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);

  const springTiltX = useSpring(tiltX, TILT_SPRING);
  const springTiltY = useSpring(tiltY, TILT_SPRING);

  const handlePortraitMove = (e: PointerEvent<HTMLDivElement>): void => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    tiltX.set(-(py - 0.5) * 10);
    tiltY.set((px - 0.5) * 10);
  };

  const handlePortraitLeave = (): void => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <section id="home" ref={heroRef} className="relative w-full">
      <div className="mx-auto w-full max-w-[1080px] px-4 pt-10 pb-6 sm:px-6 sm:pt-14 sm:pb-8 lg:px-8">

        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[1.05fr_1fr] md:gap-6 lg:gap-10">
          <motion.div
            style={reducedMotion ? {} : { opacity: scrollOpacity, y: scrollTextY }}
            className="flex flex-col gap-4 will-change-transform"
          >
            <p className="flex flex-wrap items-center text-[20px] leading-tight font-medium tracking-tight text-foreground">
              <motion.span
                initial={reducedMotion ? false : { y: 8, opacity: 0 }}
                animate={
                  active ? { y: 0, opacity: 1 } : { y: 8, opacity: 0 }
                }
                transition={{ duration: 0.7, ease: EASE }}
                className="inline-block will-change-transform"
              >
                Hii
              </motion.span>

              <span className="relative mx-1 inline-flex h-[1.25em] w-[1.25em] items-center justify-center align-middle">
                {heroHandMounted ? (
                  <motion.span
                    {...(reducedMotion
                      ? {}
                      : { layoutId: "hero-waving-hand" })}
                    aria-hidden="true"
                    transition={{
                      layout: { type: "spring", ...HAND_GLIDE_SPRING },
                    }}
                    onLayoutAnimationComplete={() => {
                      if (introStage === "act3") setCurtainOpened(true);
                    }}
                    style={{ transformOrigin: "75% 80%" }}
                    className="inline-flex h-[1.25em] w-[1.25em] items-center justify-center will-change-transform"
                  >
                    <WavingHand className="h-[1.25em] w-[1.25em]" />
                  </motion.span>
                ) : (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none inline-flex h-[1.25em] w-[1.25em] opacity-0 select-none"
                  />
                )}
              </span>

              <motion.span
                initial={reducedMotion ? false : { y: 8, opacity: 0 }}
                animate={
                  active ? { y: 0, opacity: 1 } : { y: 8, opacity: 0 }
                }
                transition={{ duration: 0.7, ease: EASE }}
                className="inline-block will-change-transform"
              >
                , I&rsquo;m Rithesh
              </motion.span>
            </p>

            <h1 className="text-[2rem] font-medium leading-[1.08] tracking-tight text-foreground sm:text-[2.5rem] lg:text-[2.95rem]">
              {HEADLINE_LINES.map((line, idx) => (
                <SoftReveal
                  key={line}
                  delay={reducedMotion ? 0 : 0.24 + idx * 0.06}
                  active={active}
                  reducedMotion={reducedMotion}
                >
                  <span className="sm:whitespace-nowrap">{line}</span>
                </SoftReveal>
              ))}
            </h1>

            <p className="max-w-[34ch] text-[18px] leading-[1.45] tracking-tight text-muted-foreground sm:text-[22px] sm:leading-[1.4]">
              <SoftReveal
                delay={reducedMotion ? 0 : 0.36}
                active={active}
                reducedMotion={reducedMotion}
              >
                <span>{SUBTITLE_TEXT}</span>
              </SoftReveal>
            </p>

            <HeroCtas />
          </motion.div>

          <motion.div
            initial={
              reducedMotion
                ? false
                : { opacity: 0, scale: 0.96, y: 16 }
            }
            animate={
              active
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 0, scale: 0.96, y: 16 }
            }
            transition={{
              duration: 0.7,
              delay: reducedMotion ? 0 : 0.24,
              ease: EASE,
            }}
            style={reducedMotion ? {} : { y: portraitParallaxY }}
            className="relative flex justify-center will-change-transform md:-mt-4 md:justify-end lg:-mt-6"
          >
            <div
              onPointerMove={handlePortraitMove}
              onPointerLeave={handlePortraitLeave}
              className="relative flex aspect-square w-full max-w-[380px] items-end justify-center sm:max-w-[440px] md:max-w-[490px] lg:max-w-[540px]"
            >
              {/* Subtle dark behind-subject radial spotlight for natural depth separation */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[6%] -z-10 rounded-full opacity-0 transition-opacity duration-500 dark:opacity-100 dark:bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.07),transparent_68%)]"
              />

              {/* Pixel-locked cutouts with natural studio color grading, ambient drop-shadow, and subtle film grain */}
              <motion.div
                style={
                  reducedMotion
                    ? {}
                    : {
                        rotateX: springTiltX,
                        rotateY: springTiltY,
                        transformPerspective: 900,
                      }
                }
                className="relative h-full w-full will-change-transform [filter:brightness(0.96)_contrast(1.06)_saturate(0.94)_drop-shadow(0_18px_30px_rgba(17,24,39,0.12))] transition-[filter] duration-500 ease-in-out dark:[filter:brightness(0.94)_contrast(1.08)_saturate(0.92)_drop-shadow(0_24px_38px_rgba(0,0,0,0.85))]"
              >
                <Image
                  src={DARK_CUTOUT_PORTRAIT}
                  alt="Rithesh Kumar portrait"
                  fill
                  priority
                  sizes="(min-width: 1024px) 540px, (min-width: 768px) 490px, 100vw"
                  draggable={false}
                  className="select-none object-contain object-bottom"
                />

                {mounted ? (
                  <motion.div
                    initial={false}
                    animate={{ opacity: isDark ? 0 : 1 }}
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { duration: 0.55, ease: EASE }
                    }
                    className="pointer-events-none absolute inset-0 will-change-[opacity]"
                  >
                    <Image
                      src={LIGHT_CUTOUT_PORTRAIT}
                      alt=""
                      fill
                      priority
                      sizes="(min-width: 1024px) 540px, (min-width: 768px) 490px, 100vw"
                      draggable={false}
                      className="select-none object-contain object-bottom"
                    />
                  </motion.div>
                ) : (
                  <Image
                    src={LIGHT_CUTOUT_PORTRAIT}
                    alt=""
                    fill
                    priority
                    sizes="(min-width: 1024px) 540px, (min-width: 768px) 490px, 100vw"
                    draggable={false}
                    className="pointer-events-none block select-none object-contain object-bottom dark:hidden"
                  />
                )}

                <div
                  aria-hidden="true"
                  style={{
                    backgroundImage: FILM_GRAIN_URI,
                    backgroundRepeat: "repeat",
                  }}
                  className="pointer-events-none absolute inset-0 opacity-[0.03] mix-blend-overlay"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
