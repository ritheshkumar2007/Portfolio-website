"use client";

import { RotateCcw } from "lucide-react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

type Chip = {
  label: string;
  slug: string;
  bg: string;
  fg: string;
  iconUrl?: string;
};

const CHIPS: Chip[] = [
  { label: "HTML5", slug: "html5", bg: "#E34F26", fg: "#ffffff" },
  { label: "CSS3", slug: "css", bg: "#1572B6", fg: "#ffffff" },
  { label: "JavaScript", slug: "javascript", bg: "#222222", fg: "#ffffff" },
  { label: "Angular", slug: "angular", bg: "#DD0031", fg: "#ffffff" },
  { label: "React", slug: "react", bg: "#1FB6CB", fg: "#ffffff" },
  { label: "Node.js", slug: "nodedotjs", bg: "#339933", fg: "#ffffff" },
  { label: "Express.js", slug: "express", bg: "#18181B", fg: "#ffffff" },
  { label: "MongoDB", slug: "mongodb", bg: "#00684A", fg: "#ffffff" },
  { label: "SQL", slug: "mysql", bg: "#00758F", fg: "#ffffff" },
  { label: "Figma", slug: "figma", bg: "#1f1f1f", fg: "#ffffff" },
  {
    label: "AWS",
    slug: "aws",
    bg: "#232F3E",
    fg: "#ffffff",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original.svg",
  },
  {
    label: "Azure",
    slug: "azure",
    bg: "#0078D4",
    fg: "#ffffff",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg",
  },
  { label: "Docker", slug: "docker", bg: "#2496ED", fg: "#ffffff" },
  { label: "Kubernetes", slug: "kubernetes", bg: "#326CE5", fg: "#ffffff" },
];

const CHIP_RADIUS = 14;
const ICON_RADIUS = 10;
const WALL_PAD = 16;

const ROW_TOP_CHIPS = CHIPS.slice(0, 7);
const ROW_BOTTOM_CHIPS = CHIPS.slice(7);

function wrapRange(min: number, max: number, value: number): number {
  const rangeSize = max - min;
  return ((((value - min) % rangeSize) + rangeSize) % rangeSize) + min;
}

type ChipState = {
  chip: Chip;
  body: Matter.Body;
  width: number;
  height: number;
};

export function Stack(): ReactNode {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const measureRef = useRef<HTMLDivElement | null>(null);
  const chipRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const measure = measureRef.current;
    if (!container || !measure) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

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
      const dims = measureChildren.map((el) => {
        const r = el.getBoundingClientRect();
        return { w: Math.max(80, r.width), h: Math.max(28, r.height) };
      });

      let width = container.clientWidth;
      let height = container.clientHeight;

      const engine = Engine.create();
      engine.gravity.y = 1;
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

      const states: ChipState[] = CHIPS.map((chip, i) => {
        const dim = dims[i] ?? { w: 110, h: 34 };
        const { w, h } = dim;
        const halfW = w / 2;
        const minX = WALL_PAD + halfW + 4;
        const maxX = width - WALL_PAD - halfW - 4;
        const spread = (i % 3) / 2;
        const t = Math.max(0, Math.min(1, spread + (Math.random() - 0.5) * 0.25));
        const x = minX + t * Math.max(1, maxX - minX);
        const y = -50 - Math.floor(i / 3) * 50 - Math.random() * 24;
        const body = Bodies.rectangle(x, y, w, h, {
          chamfer: { radius: CHIP_RADIUS },
          restitution: 0.35,
          friction: 0.5,
          frictionAir: 0.025,
          density: 0.0018,
          angle: (Math.random() - 0.5) * 0.4,
        });
        World.add(world, body);
        return { chip, body, width: w, height: h };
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
        for (let i = 0; i < states.length; i++) {
          const s = states[i];
          const el = chipRefs.current[i];
          if (!s || !el) continue;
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
        for (const s of states) {
          const minBodyX = WALL_PAD + s.width / 2 + 2;
          const maxBodyX = Math.max(minBodyX, newW - WALL_PAD - s.width / 2 - 2);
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
      cleanup?.();
    };
  }, [resetKey]);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
          Stack
        </h3>
      </div>

      <DualStackMarquee reducedMotion={reducedMotion} />

      <div className="relative h-72 overflow-hidden rounded-4xl border border-[rgba(10,10,10,0.08)] bg-surface-subtle sm:h-64 dark:border-foreground/5 dark:bg-foreground/5">
        <button
          type="button"
          onClick={() => setResetKey((k) => k + 1)}
          aria-label="Reset stack"
          className="focus-ring absolute top-3 right-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[rgba(10,10,10,0.12)] bg-surface text-foreground shadow-sm transition-colors hover:border-[rgba(10,10,10,0.25)] dark:border-foreground/8 dark:bg-background dark:text-foreground/70 dark:shadow-none dark:hover:text-foreground"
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
              style={{ transform: "translate3d(-9999px, -9999px, 0)" }}
            >
              <ChipPill chip={chip} />
            </div>
          ))}
        </div>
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
        className="relative overflow-hidden rounded-3xl border border-[rgba(10,10,10,0.08)] bg-surface-subtle p-3 dark:border-foreground/5 dark:bg-foreground/5"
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
    <div
      aria-label="Tech stack showcase"
      className="relative flex flex-col gap-1.5 overflow-hidden rounded-3xl border border-[rgba(10,10,10,0.08)] bg-surface-subtle py-2.5 dark:border-foreground/5 dark:bg-foreground/5"
      style={{
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
        maskImage:
          "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
      }}
    >
      <VelocityMarqueeRow
        chips={ROW_TOP_CHIPS}
        baseVelocity={-2.1}
        scrollVelocity={scrollVelocity}
      />
      <VelocityMarqueeRow
        chips={ROW_BOTTOM_CHIPS}
        baseVelocity={2.1}
        scrollVelocity={scrollVelocity}
      />
    </div>
  );
}

function VelocityMarqueeRow({
  chips,
  baseVelocity,
  scrollVelocity,
}: {
  chips: Chip[];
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
    Math.min(1.8, Math.abs(v) / 600),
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
      className="group inline-flex shrink-0 items-center gap-2 rounded-2xl border border-[rgba(10,10,10,0.08)] bg-surface px-3 py-1.5 text-[13px] font-medium tracking-tight text-foreground shadow-[0_1px_3px_rgba(10,10,10,0.04)] transition-colors hover:border-[rgba(10,10,10,0.2)] sm:text-[14px] dark:border-foreground/8 dark:bg-background dark:text-foreground/85 dark:shadow-none dark:hover:border-white/20"
    >
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#F1F3F5] p-1 ring-1 ring-[rgba(10,10,10,0.06)] transition-transform duration-200 will-change-transform group-hover:scale-[1.12] dark:bg-white/95 dark:ring-0">
        <img
          src={chip.iconUrl ?? `https://cdn.simpleicons.org/${chip.slug}`}
          alt=""
          width={16}
          height={16}
          className="h-4 w-4"
          draggable={false}
        />
      </span>
      <span>{chip.label}</span>
    </motion.div>
  );
}

function ChipPill({ chip }: { chip: Chip }): ReactNode {
  return (
    <div
      className="ring-1 ring-black/10 dark:ring-white/15 inline-flex items-center gap-1.5 p-1 pr-2 text-[13px] font-medium tracking-tight sm:gap-2 sm:text-[16px]"
      style={{
        backgroundColor: chip.bg,
        color: chip.fg,
        borderRadius: `${CHIP_RADIUS}px`,
      }}
    >
      <span
        className="inline-flex h-7 w-7 items-center justify-center bg-white/95 sm:h-8 sm:w-8"
        style={{ borderRadius: `${ICON_RADIUS}px` }}
        aria-hidden="true"
      >
        <img
          src={chip.iconUrl ?? `https://cdn.simpleicons.org/${chip.slug}`}
          alt=""
          width={18}
          height={18}
          className="h-4 w-4 sm:h-5 sm:w-5"
          draggable={false}
        />
      </span>
      <span>{chip.label}</span>
    </div>
  );
}
