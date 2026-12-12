"use client";

import { Cloud, Code2, Github, GraduationCap, Linkedin } from "lucide-react";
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
import { profile } from "@/lib/config";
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
    () => false
  );
}

const HEADLINE_LINES = [
  "Building Digital",
  "Experiences &",
  "Cloud-Powered",
  "Systems.",
] as const;

const SUBTITLE_TEXT =
  "I build modern web applications, intuitive interfaces, and scalable systems with a focus on clean design and reliable engineering.";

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
        reducedMotion ? false : { y: 18, opacity: 0, filter: "blur(4px)" }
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
    <section
      id="home"
      ref={heroRef}
      className="relative w-full lg:flex lg:min-h-[90vh] lg:items-center"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 pt-12 pb-6 max-[380px]:pt-20 sm:px-6 sm:pt-16 sm:pb-8 lg:px-12 lg:pt-16 lg:pb-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[1.05fr_1fr] md:gap-8 lg:gap-12">
          <motion.div
            style={
              reducedMotion ? {} : { opacity: scrollOpacity, y: scrollTextY }
            }
            className="flex flex-col gap-4 will-change-transform sm:gap-5"
          >
            <p className="text-foreground flex flex-wrap items-center text-[19px] leading-tight font-medium tracking-tight sm:text-[21px] lg:text-[23px]">
              <motion.span
                initial={reducedMotion ? false : { y: 8, opacity: 0 }}
                animate={active ? { y: 0, opacity: 1 } : { y: 8, opacity: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
                className="inline-block will-change-transform"
              >
                Hii
              </motion.span>

              <span className="relative ml-1 inline-flex h-[1.25em] w-[1.25em] items-center justify-center align-middle">
                {heroHandMounted ? (
                  <motion.span
                    {...(reducedMotion ? {} : { layoutId: "hero-waving-hand" })}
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
                animate={active ? { y: 0, opacity: 1 } : { y: 8, opacity: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
                className="inline-block will-change-transform"
              >
                , I&rsquo;m Rithesh Kumar
              </motion.span>
            </p>

            <h1 className="text-foreground max-w-[14ch] text-[2.6rem] leading-[1.08] font-medium tracking-[-0.055em] sm:text-[3.4rem] lg:text-[4.25rem]">
              {HEADLINE_LINES.map((line, idx) => (
                <SoftReveal
                  key={line}
                  delay={reducedMotion ? 0 : 0.2 + idx * 0.055}
                  active={active}
                  reducedMotion={reducedMotion}
                >
                  <span>{line}</span>
                </SoftReveal>
              ))}
            </h1>

            <p className="text-foreground/75 text-[15px] font-semibold tracking-[0.02em] sm:text-[17px] lg:text-lg">
              Full-Stack Developer{" "}
              <span className="text-foreground/35 px-1">|</span> Cloud &amp;
              DevOps
            </p>

            <p className="text-muted-foreground max-w-[50ch] text-base leading-[1.7] tracking-tight sm:text-lg lg:text-[19px]">
              <SoftReveal
                delay={reducedMotion ? 0 : 0.36}
                active={active}
                reducedMotion={reducedMotion}
              >
                <span>{SUBTITLE_TEXT}</span>
              </SoftReveal>
            </p>

            <HeroCtas />

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{
                duration: 0.6,
                delay: reducedMotion ? 0 : 0.5,
                ease: EASE,
              }}
              role="group"
              aria-label="Social profiles"
              className="flex items-center gap-2 pt-1"
            >
              <span className="text-muted-foreground mr-1 text-xs font-medium">
                Find me on
              </span>
              <a
                aria-label="LinkedIn profile"
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="focus-ring border-foreground/10 text-foreground/75 hover:border-foreground/25 hover:bg-foreground/5 hover:text-foreground inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors"
              >
                <Linkedin aria-hidden="true" className="h-4 w-4" />
              </a>
              <a
                aria-label="GitHub profile"
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                className="focus-ring border-foreground/10 text-foreground/75 hover:border-foreground/25 hover:bg-foreground/5 hover:text-foreground inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors"
              >
                <Github aria-hidden="true" className="h-4 w-4" />
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 16 }}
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
              className="relative flex aspect-square w-full max-w-[360px] items-end justify-center sm:max-w-[420px] md:max-w-[480px]"
            >
              {/* Subtle dark behind-subject radial spotlight for natural depth separation */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[6%] -z-10 rounded-full opacity-0 transition-opacity duration-500 dark:bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.07),transparent_68%)] dark:opacity-100"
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
                className="relative h-full w-full [filter:brightness(0.96)_contrast(1.06)_saturate(0.94)_drop-shadow(0_18px_30px_rgba(17,24,39,0.12))] transition-[filter] duration-500 ease-in-out will-change-transform dark:[filter:brightness(0.94)_contrast(1.08)_saturate(0.92)_drop-shadow(0_24px_38px_rgba(0,0,0,0.85))]"
              >
                <Image
                  src={DARK_CUTOUT_PORTRAIT}
                  alt="Rithesh Kumar portrait"
                  fill
                  priority
                  sizes="(min-width: 1024px) 480px, (min-width: 768px) 480px, 100vw"
                  draggable={false}
                  className="object-contain object-bottom select-none"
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
                      sizes="(min-width: 1024px) 480px, (min-width: 768px) 480px, 100vw"
                      draggable={false}
                      className="object-contain object-bottom select-none"
                    />
                  </motion.div>
                ) : (
                  <Image
                    src={LIGHT_CUTOUT_PORTRAIT}
                    alt=""
                    fill
                    priority
                    sizes="(min-width: 1024px) 480px, (min-width: 768px) 480px, 100vw"
                    draggable={false}
                    className="pointer-events-none block object-contain object-bottom select-none dark:hidden"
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

        <div className="border-foreground/10 mt-8 grid grid-cols-1 gap-4 border-t pt-6 sm:mt-12 sm:grid-cols-3 sm:gap-6 sm:pt-8">
          {[
            { label: "Full Stack Development", mark: "01", Icon: Code2 },
            { label: "Cloud & DevOps", mark: "02", Icon: Cloud },
            {
              label: "Computer Science Student",
              mark: "03",
              Icon: GraduationCap,
            },
          ].map(({ label, mark, Icon }) => (
            <div key={label} className="flex items-center gap-3 py-1.5">
              <span className="text-muted-foreground/70 font-mono text-[10px] tracking-wider">
                {mark}
              </span>
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#DCE8E2] text-[#526b5f] dark:bg-[#22332b] dark:text-[#c2d6c9]">
                <Icon aria-hidden="true" className="h-4 w-4" />
              </span>
              <span className="text-foreground/75 text-[15px] font-medium tracking-tight sm:text-base">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
