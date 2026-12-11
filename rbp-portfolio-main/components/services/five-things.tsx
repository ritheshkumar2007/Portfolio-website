"use client";

import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import Image from "next/image";
import { useRef, type ReactNode } from "react";

import {
  BLUEPRINT_EASE,
  BLUEPRINT_REVEAL_ACTIVE,
  BLUEPRINT_REVEAL_INITIAL,
  BLUEPRINT_VIEWPORT,
} from "@/components/ui/blueprint-reveal";

type ServiceItem = {
  id: string;
  index: string;
  title: string;
  description: string;
  backdropColor: string;
  image: string;
  imageAlt: string;
};

const SERVICES: readonly ServiceItem[] = [
  {
    id: "web-design",
    index: "01",
    title: "Web design",
    description:
      "Custom websites designed from a blank page for clarity, structure, and intent.",
    backdropColor: "#E8A598",
    image: "/service-1.webp",
    imageAlt: "Web design mobile and desktop layout preview",
  },
  {
    id: "full-stack-development",
    index: "02",
    title: "Full Stack Development",
    description:
      "Fast, scalable web applications built with React, Node.js, and clean APIs.",
    backdropColor: "#ABA7E8",
    image: "/service-2.webp",
    imageAlt: "Full Stack Development web application mockup preview",
  },
  {
    id: "ui-ux-design",
    index: "03",
    title: "UI/UX Design",
    description:
      "Structure, wireframes, and design systems grounded in how users actually behave.",
    backdropColor: "#0D7A5F",
    image: "/service-3.webp",
    imageAlt: "UI/UX Design system and mobile screen preview",
  },
  {
    id: "cloud-devops",
    index: "04",
    title: "Cloud & DevOps",
    description:
      "Containerized deployments and CI/CD pipelines powered by Docker, Kubernetes, and AWS.",
    backdropColor: "#7A9EC2",
    image: "/service-4.webp",
    imageAlt: "Cloud and DevOps product showcase mockup preview",
  },
  {
    id: "care-support",
    index: "05",
    title: "Care & support",
    description:
      "Performance tuning, updates, and technical support after launch for as long as you need.",
    backdropColor: "#78B7C5",
    image: "/service-5.webp",
    imageAlt: "Care and support responsive web preview",
  },
];

const SCROLL_SPRING = {
  stiffness: 380,
  damping: 36,
  mass: 0.15,
} as const;

export function FiveThings(): ReactNode {
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = Boolean(useReducedMotion());
  const stageInView = useInView(stageRef, {
    once: false,
    amount: 0.15,
    margin: "-60px 0px -60px 0px",
  });
  const visible = reducedMotion || stageInView;

  // Continuous GPU-driven scroll progress across the desktop runway
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING);
  const continuousIndex = useTransform(smoothProgress, [0, 1], [0, 4], {
    clamp: true,
  });
  const pillY = useTransform(continuousIndex, (v) => `${v * 100}%`);

  const totalLabel = String(SERVICES.length).padStart(2, "0");

  return (
    <section
      id="services"
      aria-labelledby="five-things-heading"
      className="relative w-full scroll-mt-20"
    >
      {/* Desktop: Scroll-Only Sticky Showcase (Zero click/hover switches, zero React state churn) */}
      {!reducedMotion && (
        <div ref={runwayRef} className="relative hidden h-[230vh] lg:block">
          <div
            ref={stageRef}
            className="mx-auto flex w-full max-w-[1320px] flex-col px-6 sm:px-8 lg:sticky lg:top-0 lg:h-screen lg:justify-center lg:px-12 lg:pt-16 lg:pb-6"
          >
            {/* Header Bar */}
            <motion.div
              initial={BLUEPRINT_REVEAL_INITIAL}
              animate={
                visible ? BLUEPRINT_REVEAL_ACTIVE : BLUEPRINT_REVEAL_INITIAL
              }
              transition={{ duration: 0.48, ease: BLUEPRINT_EASE }}
              className="mb-6 flex items-end justify-between gap-4 will-change-transform lg:mb-8"
            >
              <h2
                id="five-things-heading"
                className="text-4xl font-bold tracking-tight text-[#111827] xl:text-6xl dark:text-white"
              >
                Five things I do well
              </h2>

              <p className="max-w-xs text-right text-base leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                From first wireframe to cloud deployment: design, build, and
                scale.
              </p>
            </motion.div>

            {/* Equal-Height 2-Column Sticky Body */}
            <motion.div
              initial={BLUEPRINT_REVEAL_INITIAL}
              animate={
                visible ? BLUEPRINT_REVEAL_ACTIVE : BLUEPRINT_REVEAL_INITIAL
              }
              transition={{ duration: 0.5, delay: 0.08, ease: BLUEPRINT_EASE }}
              className="grid grid-cols-12 items-stretch gap-10 will-change-transform xl:gap-14"
            >
              {/* Left Column: Non-Interactive Scroll-Driven Rows (01 -> 05) */}
              <div className="relative col-span-8 grid grid-rows-5 select-none">
                {/* Single GPU Sliding Pill Highlight driven purely by scroll */}
                <motion.div
                  aria-hidden="true"
                  style={{ y: pillY }}
                  className="pointer-events-none absolute top-0 right-0 left-0 h-[20%] rounded-2xl bg-[#0F0F0F] will-change-transform dark:bg-white"
                />

                {SERVICES.map((service, idx) => (
                  <ScrollServiceRow
                    key={service.id}
                    service={service}
                    index={idx}
                    continuousIndex={continuousIndex}
                  />
                ))}
              </div>

              {/* Right Column: Equal-Height Scroll-Driven Colored Card */}
              <div className="relative col-span-4 flex h-full flex-col">
                <div
                  className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl p-8 shadow-[0_18px_40px_-14px_rgba(10,10,10,0.18)] ring-1 ring-black/8 dark:shadow-[0_22px_48px_-16px_rgba(0,0,0,0.65)] dark:ring-white/10"
                  style={{ contain: "layout paint" }}
                >
                  {/* Layered Colored Backdrops Blending Smoothly with Scroll */}
                  {SERVICES.map((service, idx) => (
                    <ScrollBackdropLayer
                      key={`bg-${service.id}`}
                      color={service.backdropColor}
                      index={idx}
                      continuousIndex={continuousIndex}
                    />
                  ))}

                  {/* Pre-Decoded Mockup Stack Driven Purely by Scroll */}
                  <div className="relative flex min-h-0 flex-1 items-center justify-center">
                    {SERVICES.map((service, idx) => (
                      <ScrollPreviewImage
                        key={service.id}
                        service={service}
                        index={idx}
                        continuousIndex={continuousIndex}
                      />
                    ))}
                  </div>

                  {/* Bottom-Left Scroll Counter Badge (01 / 05 -> 05 / 05) */}
                  <div className="relative z-20 mt-2 inline-flex items-center self-start rounded-full bg-white px-3.5 py-1.5 font-mono text-xs font-semibold tracking-wider text-[#0A0A0A] tabular-nums shadow-sm">
                    <span className="relative inline-block h-[1.1em] w-[1.45em] align-middle">
                      {SERVICES.map((service, idx) => (
                        <ScrollCounterDigit
                          key={`digit-${service.id}`}
                          label={service.index}
                          index={idx}
                          continuousIndex={continuousIndex}
                        />
                      ))}
                    </span>
                    <span className="ml-1 text-[#0A0A0A]/75">
                      / {totalLabel}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}

      {/* Mobile (< 1024px) & Reduced Motion: Clean Scroll-Reveal Cards (No Sticky Runway, No Click Handlers) */}
      <div
        className={`mx-auto w-full max-w-[1320px] px-4 py-12 sm:px-6 sm:py-16 lg:px-12 lg:py-0 ${
          reducedMotion ? "block" : "block lg:hidden"
        }`}
      >
        <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <h2
            id={reducedMotion ? "five-things-heading" : undefined}
            className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl dark:text-white"
          >
            Five things I do well
          </h2>
          <p className="max-w-xs text-base leading-relaxed text-[#4B5563] md:text-right dark:text-[#9CA3AF]">
            From first wireframe to cloud deployment: design, build, and scale.
          </p>
        </div>

        <div className="flex flex-col gap-5">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={`mobile-${service.id}`}
              initial={
                reducedMotion
                  ? BLUEPRINT_REVEAL_ACTIVE
                  : BLUEPRINT_REVEAL_INITIAL
              }
              whileInView={BLUEPRINT_REVEAL_ACTIVE}
              viewport={BLUEPRINT_VIEWPORT}
              transition={{
                duration: reducedMotion ? 0 : 0.48,
                delay: reducedMotion ? 0 : idx * 0.05,
                ease: BLUEPRINT_EASE,
              }}
              className="bg-surface grid grid-cols-1 overflow-hidden rounded-3xl border border-black/10 shadow-[0_12px_32px_-12px_rgba(10,10,10,0.12)] sm:grid-cols-[1.2fr_0.9fr] dark:border-white/10 dark:bg-neutral-950"
            >
              <div className="flex flex-col justify-center gap-3 p-6 sm:p-8">
                <span className="font-mono text-xs font-medium tracking-wider text-[#4B5563] tabular-nums dark:text-[#9CA3AF]">
                  {service.index} →
                </span>
                <h3 className="text-2xl font-semibold tracking-tight text-[#111827] sm:text-3xl dark:text-white">
                  {service.title}
                </h3>
                <p className="text-base leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                  {service.description}
                </p>
              </div>
              <div
                style={{ backgroundColor: service.backdropColor }}
                className="relative flex min-h-[280px] items-center justify-center p-6 sm:min-h-[320px]"
              >
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  width={260}
                  height={350}
                  className="h-auto max-h-[240px] w-auto object-contain sm:max-h-[280px]"
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 font-mono text-[11px] font-semibold text-[#0A0A0A] tabular-nums shadow-sm">
                  {service.index} / {totalLabel}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function getSegmentInputAndOutput(index: number): {
  input: number[];
  output: number[];
} {
  if (index === 0) {
    return { input: [0, 0.4, 0.85], output: [1, 1, 0] };
  }
  if (index === 4) {
    return { input: [3.15, 3.6, 4.0], output: [0, 1, 1] };
  }
  return {
    input: [index - 0.65, index - 0.2, index + 0.2, index + 0.65],
    output: [0, 1, 1, 0],
  };
}

function ScrollServiceRow({
  service,
  index,
  continuousIndex,
}: {
  service: ServiceItem;
  index: number;
  continuousIndex: MotionValue<number>;
}): ReactNode {
  const { input, output } = getSegmentInputAndOutput(index);
  const activeOpacity = useTransform(continuousIndex, input, output, {
    clamp: true,
  });
  const inactiveOpacity = useTransform(activeOpacity, [0, 1], [1, 0]);

  return (
    <div className="relative flex items-center px-6 py-5 xl:py-6">
      {/* Bottom Hairline Divider (fades out while pill passes over) */}
      <motion.span
        aria-hidden="true"
        style={{ opacity: inactiveOpacity }}
        className="pointer-events-none absolute inset-x-6 bottom-0 h-px bg-black/10 dark:bg-white/10"
      />

      {/* Base Inactive Text Layer */}
      <motion.div
        style={{ opacity: inactiveOpacity }}
        className="relative z-10 grid w-full grid-cols-[52px_minmax(0,1.25fr)_minmax(0,1fr)] items-center gap-4 will-change-[opacity]"
      >
        <span className="font-mono text-xs font-medium tracking-wider text-[#4B5563] tabular-nums dark:text-[#9CA3AF]">
          {service.index} →
        </span>
        <span className="text-3xl leading-[1.06] font-semibold tracking-tight text-[#111827] xl:text-4xl dark:text-white">
          {service.title}
        </span>
        <span className="max-w-xs justify-self-end text-left text-base leading-snug text-[#4B5563] dark:text-[#9CA3AF]">
          {service.description}
        </span>
      </motion.div>

      {/* Inverted Active Text Layer Overlaid in Exact Same Grid Geometry */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: activeOpacity }}
        className="pointer-events-none absolute inset-x-6 inset-y-5 z-20 grid grid-cols-[52px_minmax(0,1.25fr)_minmax(0,1fr)] items-center gap-4 will-change-[opacity] xl:inset-y-6"
      >
        <span className="font-mono text-xs font-medium tracking-wider text-white/90 tabular-nums dark:text-[#0A0A0A]/85">
          {service.index} →
        </span>
        <span className="text-3xl leading-[1.06] font-semibold tracking-tight text-white xl:text-4xl dark:text-[#0A0A0A]">
          {service.title}
        </span>
        <span className="max-w-xs justify-self-end text-left text-base leading-snug text-white/85 dark:text-[#0A0A0A]/80">
          {service.description}
        </span>
      </motion.div>
    </div>
  );
}

function ScrollBackdropLayer({
  color,
  index,
  continuousIndex,
}: {
  color: string;
  index: number;
  continuousIndex: MotionValue<number>;
}): ReactNode {
  const start = Math.max(0, index - 0.65);
  const end = Math.max(0.01, index - 0.1);
  const opacity = useTransform(continuousIndex, [start, end], [0, 1], {
    clamp: true,
  });

  if (index === 0) {
    return (
      <div
        aria-hidden="true"
        style={{ backgroundColor: color, zIndex: 0 }}
        className="pointer-events-none absolute inset-0"
      />
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ backgroundColor: color, opacity, zIndex: index }}
      className="pointer-events-none absolute inset-0 will-change-[opacity]"
    />
  );
}

function ScrollPreviewImage({
  service,
  index,
  continuousIndex,
}: {
  service: ServiceItem;
  index: number;
  continuousIndex: MotionValue<number>;
}): ReactNode {
  const { input, output } = getSegmentInputAndOutput(index);
  const opacity = useTransform(continuousIndex, input, output, { clamp: true });

  const y = useTransform(
    continuousIndex,
    [index - 1, index, index + 1],
    [22, 0, -22],
    { clamp: true }
  );
  const scale = useTransform(
    continuousIndex,
    [index - 0.85, index, index + 0.85],
    [0.95, 1, 0.96],
    { clamp: true }
  );

  return (
    <motion.div
      style={{ opacity, y, scale, zIndex: 10 }}
      className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
    >
      <Image
        src={service.image}
        alt={service.imageAlt}
        width={290}
        height={390}
        priority
        loading="eager"
        decoding="async"
        className="mx-auto my-auto h-auto max-h-[82%] w-auto max-w-full object-contain"
      />
    </motion.div>
  );
}

function ScrollCounterDigit({
  label,
  index,
  continuousIndex,
}: {
  label: string;
  index: number;
  continuousIndex: MotionValue<number>;
}): ReactNode {
  const { input, output } = getSegmentInputAndOutput(index);
  const opacity = useTransform(continuousIndex, input, output, { clamp: true });

  return (
    <motion.span
      style={{ opacity }}
      className="absolute inset-0 flex items-center justify-start leading-none"
    >
      {label}
    </motion.span>
  );
}
