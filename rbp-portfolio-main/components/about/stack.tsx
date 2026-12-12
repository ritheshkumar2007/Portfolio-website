"use client";

import {
  Bot,
  Box,
  Code2,
  Database,
  FileSearch,
  Infinity as InfinityIcon,
  RotateCcw,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import {
  BLUEPRINT_EASE,
  BLUEPRINT_REVEAL_ACTIVE,
  BLUEPRINT_REVEAL_INITIAL,
  BLUEPRINT_VIEWPORT,
  BlueprintCardFrame,
} from "@/components/ui/blueprint-reveal";

type Chip = {
  label: string;
  bg: string;
  fg: string;
  iconUrl?: string;
  lucideIcon?: LucideIcon;
  iconColor?: string;
};

const CHIPS: readonly Chip[] = [
  // Frontend, Mobile & Design (8)
  {
    label: "HTML5",
    bg: "#E34F26",
    fg: "#ffffff",
    iconUrl: "https://cdn.simpleicons.org/html5",
  },
  {
    label: "CSS3",
    bg: "#1572B6",
    fg: "#ffffff",
    iconUrl: "https://cdn.simpleicons.org/css",
  },
  {
    label: "JavaScript",
    bg: "#1E1E1E",
    fg: "#ffffff",
    iconUrl: "https://cdn.simpleicons.org/javascript/EAB308",
  },
  {
    label: "Angular",
    bg: "#DD0031",
    fg: "#ffffff",
    iconUrl: "https://cdn.simpleicons.org/angular",
  },
  {
    label: "Bootstrap",
    bg: "#7952B3",
    fg: "#ffffff",
    iconUrl: "https://cdn.simpleicons.org/bootstrap",
  },
  {
    label: "React",
    bg: "#149ECA",
    fg: "#ffffff",
    iconUrl: "https://cdn.simpleicons.org/react",
  },
  {
    label: "React Native",
    bg: "#087EA4",
    fg: "#ffffff",
    iconUrl: "https://cdn.simpleicons.org/react/087EA4",
  },
  {
    label: "Figma",
    bg: "#1E1E1E",
    fg: "#ffffff",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg",
  },

  // Backend & Databases (6)
  {
    label: "Node.js",
    bg: "#339933",
    fg: "#ffffff",
    iconUrl: "https://cdn.simpleicons.org/nodedotjs",
  },
  {
    label: "Express.js",
    bg: "#1E1E1E",
    fg: "#ffffff",
    iconUrl: "https://cdn.simpleicons.org/express",
  },
  {
    label: ".NET",
    bg: "#512BD4",
    fg: "#ffffff",
    iconUrl: "https://cdn.simpleicons.org/dotnet",
  },
  {
    label: "C#",
    bg: "#68217A",
    fg: "#ffffff",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg",
  },
  {
    label: "MongoDB",
    bg: "#47A248",
    fg: "#ffffff",
    iconUrl: "https://cdn.simpleicons.org/mongodb",
  },
  {
    label: "SQL",
    bg: "#00758F",
    fg: "#ffffff",
    iconUrl: "https://cdn.simpleicons.org/mysql",
  },

  // DevOps, Cloud & Tools (11)
  {
    label: "Git",
    bg: "#F05032",
    fg: "#ffffff",
    iconUrl: "https://cdn.simpleicons.org/git",
  },
  {
    label: "GitHub",
    bg: "#181717",
    fg: "#ffffff",
    iconUrl: "https://cdn.simpleicons.org/github",
  },
  {
    label: "Jenkins",
    bg: "#D24939",
    fg: "#ffffff",
    iconUrl: "https://cdn.simpleicons.org/jenkins",
  },
  {
    label: "Docker",
    bg: "#2496ED",
    fg: "#ffffff",
    iconUrl: "https://cdn.simpleicons.org/docker",
  },
  {
    label: "Kubernetes",
    bg: "#326CE5",
    fg: "#ffffff",
    iconUrl: "https://cdn.simpleicons.org/kubernetes",
  },
  {
    label: "Terraform",
    bg: "#7B42BC",
    fg: "#ffffff",
    iconUrl: "https://cdn.simpleicons.org/terraform",
  },
  {
    label: "CI/CD",
    bg: "#0EA5E9",
    fg: "#ffffff",
    lucideIcon: InfinityIcon,
    iconColor: "#0EA5E9",
  },
  {
    label: "AWS",
    bg: "#232F3E",
    fg: "#ffffff",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original.svg",
  },
  {
    label: "Azure",
    bg: "#0078D4",
    fg: "#ffffff",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg",
  },
  {
    label: "Azure DevOps",
    bg: "#0078D7",
    fg: "#ffffff",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuredevops/azuredevops-original.svg",
  },
  {
    label: "Blockster",
    bg: "#4F46E5",
    fg: "#ffffff",
    lucideIcon: Box,
    iconColor: "#4F46E5",
  },

  // AI & Data Engineering (4)
  {
    label: "LLM",
    bg: "#8B5CF6",
    fg: "#ffffff",
    lucideIcon: Sparkles,
    iconColor: "#8B5CF6",
  },
  {
    label: "AI Agent",
    bg: "#EC4899",
    fg: "#ffffff",
    lucideIcon: Bot,
    iconColor: "#EC4899",
  },
  {
    label: "RAG",
    bg: "#10B981",
    fg: "#ffffff",
    lucideIcon: FileSearch,
    iconColor: "#10B981",
  },
  {
    label: "Vector DB",
    bg: "#06B6D4",
    fg: "#ffffff",
    lucideIcon: Database,
    iconColor: "#06B6D4",
  },
];

const CHIP_RADIUS = 13;
const ICON_RADIUS = 8;
const WALL_PAD = 14;
const DROP_STAGGER_MS = 35;

const ROW_TOP_CHIPS = CHIPS.slice(0, 15);
const ROW_BOTTOM_CHIPS = CHIPS.slice(15);

function wrapRange(min: number, max: number, value: number): number {
  const rangeSize = max - min;
  return ((((value - min) % rangeSize) + rangeSize) % rangeSize) + min;
}

type ChipState = {
  index: number;
  body: Matter.Body;
  width: number;
  height: number;
};

export function Stack(): ReactNode {
  const reducedMotion = useReducedMotion();
  const physicsWrapperRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const measureRef = useRef<HTMLDivElement | null>(null);
  const chipRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [resetKey, setResetKey] = useState(0);

  const physicsInView = useInView(physicsWrapperRef, {
    once: false,
    amount: 0.15,
    margin: "-60px 0px -60px 0px",
  });

  useEffect(() => {
    if (!physicsInView || reducedMotion) return;

    const container = containerRef.current;
    const measure = measureRef.current;
    if (!container || !measure) return;

    const chipElements = [...chipRefs.current];
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    const timers: number[] = [];

    // Hide all chip elements until their staggered drop spawns them
    for (const el of chipElements) {
      if (el) {
        el.style.transform = "translate3d(-9999px, -9999px, 0)";
        el.style.opacity = "0";
        el.style.transition = "opacity 220ms ease";
      }
    }

    void (async () => {
      const Matter = await import("matter-js");
      if (cancelled) return;

      const {
        Engine,
        Runner,
        World,
        Bodies,
        Body,
        Mouse,
        MouseConstraint,
        Events,
      } = Matter;

      const measureChildren = Array.from(measure.children) as HTMLElement[];
      const dims = measureChildren.map((el) => ({
        w: Math.max(72, el.offsetWidth),
        h: Math.max(26, el.offsetHeight),
      }));

      let width = container.clientWidth;
      let height = container.clientHeight;

      const engine = Engine.create();
      engine.gravity.y = 1.05;
      const world = engine.world;

      const wallThickness = 400;
      const floor = Bodies.rectangle(
        width / 2,
        height - WALL_PAD + wallThickness / 2,
        width * 3,
        wallThickness,
        { isStatic: true }
      );
      const leftWall = Bodies.rectangle(
        WALL_PAD - wallThickness / 2,
        height / 2,
        wallThickness,
        height * 4,
        { isStatic: true }
      );
      const rightWall = Bodies.rectangle(
        width - WALL_PAD + wallThickness / 2,
        height / 2,
        wallThickness,
        height * 4,
        { isStatic: true }
      );
      World.add(world, [floor, leftWall, rightWall]);

      const activeStates: ChipState[] = [];

      CHIPS.forEach((_, i) => {
        const timer = window.setTimeout(() => {
          if (cancelled) return;
          const dim = dims[i] ?? { w: 96, h: 30 };
          const { w, h } = dim;
          const halfW = w / 2;
          const minX = WALL_PAD + halfW + 4;
          const maxX = Math.max(minX, width - WALL_PAD - halfW - 4);
          const spread = ((i * 7) % 11) / 10;
          const t = Math.max(
            0,
            Math.min(1, spread + (Math.random() - 0.5) * 0.16)
          );
          const x = minX + t * (maxX - minX);
          const y = -20 - (i % 2) * 14;

          const body = Bodies.rectangle(x, y, w, h, {
            chamfer: { radius: CHIP_RADIUS },
            restitution: 0.36,
            friction: 0.48,
            frictionAir: 0.018,
            density: 0.0018,
            angle: (Math.random() - 0.5) * 0.45,
          });
          Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.06);
          World.add(world, body);
          const el = chipElements[i];
          if (el) el.style.opacity = "1";
          activeStates.push({ index: i, body, width: w, height: h });
        }, i * DROP_STAGGER_MS);

        timers.push(timer);
      });

      const mouse = Mouse.create(container);
      const wheelTarget = mouse.element as HTMLElement & {
        mousewheel?: EventListener;
      };
      if (wheelTarget.mousewheel) {
        wheelTarget.removeEventListener("wheel", wheelTarget.mousewheel);
        wheelTarget.removeEventListener(
          "DOMMouseScroll",
          wheelTarget.mousewheel
        );
      }

      const mouseConstraint = MouseConstraint.create(engine, {
        mouse,
        constraint: {
          stiffness: 0.2,
          damping: 0.2,
          render: { visible: false },
        },
      });
      World.add(world, mouseConstraint);

      Events.on(mouseConstraint, "startdrag", () => {
        container.style.cursor = "grabbing";
      });
      Events.on(mouseConstraint, "enddrag", () => {
        container.style.cursor = "grab";
      });

      const runner = Runner.create();
      Runner.run(runner, engine);

      let raf = 0;
      const tick = (): void => {
        for (const s of activeStates) {
          const el = chipElements[s.index];
          if (!el) continue;
          const { x, y } = s.body.position;
          el.style.transform = `translate3d(${x - s.width / 2}px, ${y - s.height / 2}px, 0) rotate(${s.body.angle}rad)`;
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);

      const onResize = (): void => {
        const newW = container.clientWidth;
        const newH = container.clientHeight;
        if (newW === width && newH === height) return;
        Body.setPosition(floor, {
          x: newW / 2,
          y: newH - WALL_PAD + wallThickness / 2,
        });
        Body.setPosition(leftWall, {
          x: WALL_PAD - wallThickness / 2,
          y: newH / 2,
        });
        Body.setPosition(rightWall, {
          x: newW - WALL_PAD + wallThickness / 2,
          y: newH / 2,
        });
        for (const s of activeStates) {
          const minBodyX = WALL_PAD + s.width / 2 + 2;
          const maxBodyX = Math.max(
            minBodyX,
            newW - WALL_PAD - s.width / 2 - 2
          );
          if (s.body.position.x > maxBodyX) {
            Body.setPosition(s.body, { x: maxBodyX, y: s.body.position.y });
          }
        }
        width = newW;
        height = newH;
      };
      const ro = new ResizeObserver(onResize);
      ro.observe(container);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        Runner.stop(runner);
        World.clear(world, false);
        Engine.clear(engine);
      };
    })();

    return () => {
      cancelled = true;
      for (const timer of timers) {
        window.clearTimeout(timer);
      }
      cleanup?.();
      container.style.cursor = "grab";
      for (const el of chipElements) {
        if (el) el.style.opacity = "0";
      }
    };
  }, [physicsInView, reducedMotion, resetKey]);

  return (
    <div className="flex flex-col">
      <motion.div
        initial={
          reducedMotion ? BLUEPRINT_REVEAL_ACTIVE : BLUEPRINT_REVEAL_INITIAL
        }
        whileInView={BLUEPRINT_REVEAL_ACTIVE}
        viewport={BLUEPRINT_VIEWPORT}
        transition={{
          duration: reducedMotion ? 0 : 0.45,
          ease: BLUEPRINT_EASE,
        }}
        className="mb-3 flex items-center gap-3 will-change-transform"
      >
        <h3 className="text-foreground text-[17px] font-semibold tracking-tight">
          Stack
        </h3>
      </motion.div>

      <DualStackMarquee reducedMotion={reducedMotion} />

      <div ref={physicsWrapperRef} className="mt-8">
        <BlueprintCardFrame radius={32}>
          <div className="bg-surface-subtle dark:border-foreground/5 dark:bg-foreground/5 relative h-80 overflow-hidden rounded-4xl border border-[rgba(10,10,10,0.08)] sm:h-72">
            {reducedMotion ? (
              <div className="flex h-full flex-wrap content-start items-start gap-2 overflow-y-auto p-5">
                {CHIPS.map((chip) => (
                  <ChipPill key={`static-${chip.label}`} chip={chip} />
                ))}
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setResetKey((k) => k + 1)}
                  aria-label="Reset stack"
                  className="focus-ring bg-surface text-foreground dark:border-foreground/8 dark:bg-background dark:text-foreground/70 dark:hover:text-foreground absolute top-3 right-3 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[rgba(10,10,10,0.12)] shadow-sm transition-colors hover:border-[rgba(10,10,10,0.25)] dark:shadow-none"
                >
                  <RotateCcw
                    className="h-4 w-4"
                    strokeWidth={2.25}
                    aria-hidden="true"
                  />
                </button>

                <div
                  ref={measureRef}
                  aria-hidden="true"
                  className="pointer-events-none invisible absolute top-0 left-0 flex flex-wrap gap-2"
                >
                  {CHIPS.map((chip) => (
                    <ChipPill key={`m-${chip.label}`} chip={chip} />
                  ))}
                </div>

                <div
                  ref={containerRef}
                  className="absolute inset-0 cursor-grab select-none"
                  style={{ touchAction: "none" }}
                >
                  {CHIPS.map((chip, i) => (
                    <div
                      key={`${resetKey}-${chip.label}`}
                      ref={(el) => {
                        chipRefs.current[i] = el;
                      }}
                      data-stack-chip
                      className="pointer-events-none absolute top-0 left-0 will-change-transform"
                      style={{
                        transform: "translate3d(-9999px, -9999px, 0)",
                        opacity: 0,
                      }}
                    >
                      <ChipPill chip={chip} />
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </BlueprintCardFrame>
      </div>
    </div>
  );
}

function DualStackMarquee({
  reducedMotion,
}: {
  reducedMotion: boolean | null;
}): ReactNode {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  if (reducedMotion) {
    return (
      <div
        aria-label="Tech stack showcase"
        className="bg-surface-subtle dark:border-foreground/5 dark:bg-foreground/5 relative overflow-hidden rounded-3xl border border-[rgba(10,10,10,0.08)] p-3"
      >
        <div className="flex flex-wrap gap-2">
          {CHIPS.map((chip) => (
            <MarqueeChip key={chip.label} chip={chip} reducedMotion />
          ))}
        </div>
      </div>
    );
  }

  return (
    <BlueprintCardFrame radius={24}>
      <div
        aria-label="Tech stack showcase"
        className="bg-surface-subtle dark:border-foreground/5 dark:bg-foreground/5 relative flex flex-col gap-1.5 overflow-hidden rounded-3xl border border-[rgba(10,10,10,0.08)] py-2.5"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
          maskImage:
            "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
        }}
      >
        <VelocityMarqueeRow
          chips={ROW_TOP_CHIPS}
          baseVelocity={-1.8}
          scrollVelocity={scrollVelocity}
        />
        <VelocityMarqueeRow
          chips={ROW_BOTTOM_CHIPS}
          baseVelocity={1.8}
          scrollVelocity={scrollVelocity}
        />
      </div>
    </BlueprintCardFrame>
  );
}

function VelocityMarqueeRow({
  chips,
  baseVelocity,
  scrollVelocity,
}: {
  chips: readonly Chip[];
  baseVelocity: number;
  scrollVelocity: MotionValue<number>;
}): ReactNode {
  const baseX = useMotionValue(0);
  const hoveredRef = useRef(false);
  const pauseFactorRef = useRef(1);

  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityBoost = useTransform(smoothVelocity, (v) =>
    Math.min(1.8, Math.abs(v) / 600)
  );

  useAnimationFrame((_, delta) => {
    const dt = Math.min(delta, 50) / 1000;
    const targetPause = hoveredRef.current ? 0 : 1;
    pauseFactorRef.current +=
      (targetPause - pauseFactorRef.current) * Math.min(1, dt * 7);

    const speedMultiplier = (1 + velocityBoost.get()) * pauseFactorRef.current;
    baseX.set(baseX.get() + baseVelocity * speedMultiplier * dt);
  });

  const x = useTransform(baseX, (v) => `${wrapRange(-50, 0, v)}%`);
  const half = [...chips, ...chips];

  return (
    <div
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
      className="relative overflow-hidden py-0.5"
    >
      <motion.div style={{ x }} className="flex w-max will-change-transform">
        {[0, 1].map((halfIdx) => (
          <div
            key={halfIdx}
            aria-hidden={halfIdx === 1}
            className="flex shrink-0 items-center gap-2 pr-2"
          >
            {half.map((chip, idx) => (
              <MarqueeChip
                key={`${halfIdx}-${idx}-${chip.label}`}
                chip={chip}
                reducedMotion={false}
              />
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function ChipIcon({
  chip,
  sizeClass,
}: {
  chip: Chip;
  sizeClass: string;
}): ReactNode {
  const [iconFailed, setIconFailed] = useState(false);
  if (chip.lucideIcon || iconFailed) {
    const Icon = chip.lucideIcon ?? Code2;
    return (
      <Icon
        className={sizeClass}
        style={{ color: chip.iconColor ?? "#64748B" }}
        strokeWidth={2.2}
        aria-hidden="true"
      />
    );
  }
  return (
    <img
      src={chip.iconUrl}
      alt=""
      width={16}
      height={16}
      className={sizeClass}
      draggable={false}
      onError={() => setIconFailed(true)}
    />
  );
}

function MarqueeChip({
  chip,
  reducedMotion,
}: {
  chip: Chip;
  reducedMotion: boolean;
}): ReactNode {
  return (
    <motion.div
      whileHover={reducedMotion ? {} : { y: -2 }}
      transition={{ type: "spring", stiffness: 360, damping: 22 }}
      className="group bg-surface text-foreground dark:border-foreground/8 dark:bg-background dark:text-foreground/85 inline-flex shrink-0 items-center gap-2 rounded-2xl border border-[rgba(10,10,10,0.08)] px-4 py-2 text-[15px] font-medium tracking-tight shadow-[0_1px_3px_rgba(10,10,10,0.04)] transition-colors will-change-transform hover:border-[rgba(10,10,10,0.2)] sm:text-base dark:shadow-none dark:hover:border-white/20"
    >
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#F1F3F5] p-1.5 ring-1 ring-[rgba(10,10,10,0.06)] transition-transform duration-200 will-change-transform group-hover:scale-[1.12] dark:bg-white/95 dark:ring-0">
        <ChipIcon chip={chip} sizeClass="h-4 w-4" />
      </span>
      <span>{chip.label}</span>
    </motion.div>
  );
}

function ChipPill({ chip }: { chip: Chip }): ReactNode {
  return (
    <div
      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium tracking-tight ring-1 ring-black/10 dark:ring-white/15"
      style={{
        backgroundColor: chip.bg,
        color: chip.fg,
        borderRadius: `${CHIP_RADIUS}px`,
      }}
    >
      <span
        className="inline-flex h-5 w-5 shrink-0 items-center justify-center bg-white/95"
        style={{ borderRadius: `${ICON_RADIUS}px` }}
        aria-hidden="true"
      >
        <ChipIcon chip={chip} sizeClass="h-3.5 w-3.5" />
      </span>
      <span className="whitespace-nowrap">{chip.label}</span>
    </div>
  );
}
