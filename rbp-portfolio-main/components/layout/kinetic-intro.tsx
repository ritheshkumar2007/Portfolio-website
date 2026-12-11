"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { WavingHand } from "@/components/hero/waving-hand";
import { useCurtain } from "./curtain-context";

const EASE = [0.22, 1, 0.36, 1] as const;
const WIPE_EXIT_EASE = [0.76, 0, 0.24, 1] as const;
const HII_CHARS = ["H", "i", "i"] as const;

export function KineticIntro(): ReactNode {
  const reducedMotion = useReducedMotion();
  const { introStage, setIntroStage, setCurtainOpened } = useCurtain();
  const [dissolving, setDissolving] = useState(false);
  const [tuckHii, setTuckHii] = useState(false);
  const scriptTextRef = useRef<HTMLParagraphElement | null>(null);
  const portfolioRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion) {
      const raf = requestAnimationFrame(() => {
        setIntroStage("act3");
        setCurtainOpened(true);
      });
      return () => cancelAnimationFrame(raf);
    }

    // Act 1: Appear from start (~0.79s) -> hold cleanly (~0.7s) -> disappear from start at 1.5s
    const dissolveTimer = window.setTimeout(() => {
      setDissolving(true);
    }, 1500);

    // Act 2: Center-stage letter-by-letter "Hii" followed by larger organic waving hand
    const act2Timer = window.setTimeout(() => {
      setIntroStage("act2");
    }, 2050);

    // Fade "Hii" away right after the wave completes while keeping layout steady
    const tuckHiiTimer = window.setTimeout(() => {
      setTuckHii(true);
    }, 3410);

    // Act 3: Glide waving hand smoothly into Hero inline slot via layoutId
    const act3Timer = window.setTimeout(() => {
      setIntroStage("act3");
    }, 3670);

    return () => {
      window.clearTimeout(dissolveTimer);
      window.clearTimeout(act2Timer);
      window.clearTimeout(tuckHiiTimer);
      window.clearTimeout(act3Timer);
    };
  }, [reducedMotion, setCurtainOpened, setIntroStage]);

  // Measure the exact horizontal start of the letter 'e' in "Rithesh's" so "PORTFOLIO" sits directly under it
  useEffect(() => {
    if (reducedMotion || introStage !== "act1") return;

    const alignUnderE = (): void => {
      const scriptEl = scriptTextRef.current;
      const subEl = portfolioRef.current;
      if (!scriptEl || !subEl) return;

      const textNode = scriptEl.firstChild;
      if (!textNode || textNode.nodeType !== Node.TEXT_NODE) return;
      const content = textNode.textContent ?? "";
      const eIndex = content.indexOf("e");
      if (eIndex < 0) return;

      const range = document.createRange();
      range.setStart(textNode, eIndex);
      range.setEnd(textNode, eIndex + 1);
      const eRect = range.getBoundingClientRect();
      const parentRect = scriptEl.getBoundingClientRect();

      if (eRect.width > 0 && parentRect.width > 0) {
        subEl.style.marginLeft = `${Math.round(eRect.left - parentRect.left)}px`;
      }
    };

    alignUnderE();
    void document.fonts?.ready.then(alignUnderE);
    window.addEventListener("resize", alignUnderE);
    return () => window.removeEventListener("resize", alignUnderE);
  }, [introStage, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <>
      {introStage === "act1" ? (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: dissolving ? 0 : 1 }}
          transition={{ duration: 0.45, delay: dissolving ? 0.14 : 0, ease: EASE }}
          className={`fixed inset-0 z-[10002] flex items-center justify-center bg-[#F8F9FA] px-6 dark:bg-[#0A0A0A] ${
            dissolving ? "pointer-events-none" : "pointer-events-auto"
          }`}
        >
          <div className="flex flex-col items-start select-none">
            <motion.div
              initial={{
                clipPath: "inset(-15% 100% -20% -8%)",
                opacity: 0,
                filter: "blur(3px)",
              }}
              animate={
                dissolving
                  ? {
                      clipPath: "inset(-15% -8% -20% 100%)",
                      opacity: 0,
                      filter: "blur(4px)",
                    }
                  : {
                      clipPath: "inset(-15% -8% -20% -8%)",
                      opacity: 1,
                      filter: "blur(0px)",
                    }
              }
              transition={{
                duration: dissolving ? 0.48 : 0.72,
                ease: dissolving ? WIPE_EXIT_EASE : EASE,
              }}
              className="will-change-transform"
            >
              <p
                ref={scriptTextRef}
                style={{
                  fontFamily: "var(--font-tangerine), 'Tangerine', cursive",
                }}
                className="text-[clamp(5.25rem,15vw,9.75rem)] leading-[0.82] font-bold whitespace-nowrap text-[#111111] dark:text-[#F2F2F2]"
              >
                Rithesh&apos;s
              </p>
            </motion.div>

            <div
              ref={portfolioRef}
              style={{ marginLeft: "43%" }}
              className="mt-1 sm:mt-1.5"
            >
              <motion.p
                initial={{
                  clipPath: "inset(-10% 100% -15% -5%)",
                  opacity: 0,
                  filter: "blur(3px)",
                }}
                animate={
                  dissolving
                    ? {
                        clipPath: "inset(-10% -5% -15% 100%)",
                        opacity: 0,
                        filter: "blur(4px)",
                      }
                    : {
                        clipPath: "inset(-10% -5% -15% -5%)",
                        opacity: 1,
                        filter: "blur(0px)",
                      }
                }
                transition={{
                  duration: dissolving ? 0.42 : 0.55,
                  delay: dissolving ? 0.08 : 0.24,
                  ease: dissolving ? WIPE_EXIT_EASE : EASE,
                }}
                className="font-sans text-[clamp(0.85rem,1.9vw,1.25rem)] leading-none font-normal tracking-[0.34em] uppercase whitespace-nowrap text-[#111111]/90 will-change-transform dark:text-[#F2F2F2]/90"
              >
                PORTFOLIO
              </motion.p>
            </div>
          </div>
        </motion.div>
      ) : null}

      {introStage === "act2" ? (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[10002] flex items-center justify-center px-6"
        >
          <div className="flex items-center justify-center gap-4 sm:gap-5 select-none">
            <span className="inline-flex items-baseline font-serif text-[clamp(3.25rem,8vw,4.75rem)] leading-none font-medium tracking-tight text-[#0A0A0A] dark:text-[#FAFAFA]">
              {HII_CHARS.map((char, idx) => (
                <motion.span
                  key={`${char}-${idx}`}
                  initial={{ y: 28, opacity: 0, filter: "blur(5px)" }}
                  animate={
                    tuckHii
                      ? {
                          y: -14,
                          opacity: 0,
                          filter: "blur(6px)",
                          transition: {
                            duration: 0.24,
                            delay: idx * 0.03,
                            ease: EASE,
                          },
                        }
                      : {
                          y: 0,
                          opacity: 1,
                          filter: "blur(0px)",
                          transition: {
                            duration: 0.34,
                            delay: idx * 0.09,
                            ease: EASE,
                          },
                        }
                  }
                  className="inline-block will-change-transform"
                >
                  {char}
                </motion.span>
              ))}
            </span>

            <motion.span
              layoutId="hero-waving-hand"
              initial={{ scale: 0.65, opacity: 0, y: 12, rotate: 0, skewX: 0 }}
              animate={{
                opacity: 1,
                rotate: [0, 16, -6, 14, -3, 8, 0],
                scale: [0.65, 1.08, 1.02, 1.06, 1.0],
                y: [12, -4, 0, -2, 0],
                skewX: [0, -4, 2, -3, 0],
              }}
              transition={{
                layout: {
                  type: "spring",
                  stiffness: 155,
                  damping: 23,
                  mass: 0.95,
                },
                opacity: { duration: 0.26, delay: 0.34, ease: "easeOut" },
                default: { duration: 0.98, delay: 0.34, ease: "easeInOut" },
              }}
              style={{ transformOrigin: "75% 80%" }}
              className="inline-flex h-24 w-24 shrink-0 items-center justify-center sm:h-28 sm:w-28 will-change-transform"
            >
              <WavingHand
                className="h-24 w-24 sm:h-28 sm:w-28"
                animateFingers
                waveDelay={0.34}
              />
            </motion.span>
          </div>
        </div>
      ) : null}
    </>
  );
}
