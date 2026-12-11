"use client";

import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";

import {
  BLUEPRINT_EASE,
  BLUEPRINT_REVEAL_ACTIVE,
  BLUEPRINT_REVEAL_INITIAL,
  BLUEPRINT_VIEWPORT,
  useBlueprintProgress,
} from "@/components/ui/blueprint-reveal";
import { profile } from "@/lib/config";

const EASE = [0.22, 1, 0.36, 1] as const;
const BRANCH_REVEAL_START = 0.18;
const BRANCH_REVEAL_END = 0.72;
const PROJECT_IMAGE_REVEAL_START = 0.78;
const PROJECT_IMAGE_REVEAL_END = 1;

type ProjectId = "project-1" | "project-2" | "project-3" | "project-4";

type Project = {
  id: ProjectId;
  indexLabel: string;
  year: string;
  shortTitle: string;
  category: string;
  title: string;
  story: string;
  metricPill: string;
  architecture: string;
  highlights: readonly string[];
  tech: readonly string[];
  image: string;
  imageAlt: string;
  githubUrl: string;
  liveUrl: string;
};

const PROJECTS: readonly Project[] = [
  {
    id: "project-1",
    indexLabel: "01",
    year: "2026",
    shortTitle: "eatsome.",
    category: "Frontend · API Integration",
    title:
      "eatsome. — Restaurant browsing in React.js powered by the Yelp API.",
    story:
      "Built a fast neighborhood discovery experience combining modular React.js state management with live Yelp Fusion search. Designed responsive filtering by cuisine, price tier, and rating so diners can compare spots effortlessly on any screen.",
    metricPill: "2026 · React + API",
    architecture:
      "Structured as composable React filter and result containers backed by Yelp Fusion search endpoints, debounced query state, and cached restaurant detail lookups to keep interactions instant and keyboard accessible.",
    highlights: [
      "Real-time search, sort-by-rating, and neighborhood filtering powered by Yelp REST endpoints.",
      "Responsive card grid with optimistic loading states and accessible keyboard navigation.",
      "Modular React component architecture designed in Figma and tuned for fast visual feedback.",
    ],
    tech: ["React.js", "Yelp API", "JavaScript", "CSS3", "Figma"],
    image: "/project-1.webp",
    imageAlt: "eatsome restaurant browsing project preview",
    githubUrl: profile.socials.github,
    liveUrl: "https://rithesh-portfolio-mu.vercel.app/#projects",
  },
  {
    id: "project-2",
    indexLabel: "02",
    year: "2026",
    shortTitle: "Prism UI",
    category: "UI Design · Design System",
    title: "Prism UI — Responsive Design System & Component Library.",
    story:
      "Crafted a cohesive Figma design system paired with lightweight HTML5 and CSS3 layout primitives for multi-device interfaces. Standardized spacing scales, typography ramps, and adaptive tokens so light and dark surfaces stay crisp everywhere.",
    metricPill: "2026 · Design System",
    architecture:
      "Built around semantic surface, border, and ink CSS custom properties synchronized directly with an 8px Figma spacing grid and accessible focus/contrast constraints across React and Angular apps.",
    highlights: [
      "Unified typography, color, and elevation token system built for light and dark surfaces.",
      "Reusable accessible form controls, modals, and layout primitives with zero runtime bloat.",
      "Documented component variants engineered for clean handoff from Figma to React & Angular.",
    ],
    tech: ["Figma", "HTML5", "CSS3", "Design Tokens", "Responsive UI"],
    image: "/project-3.webp",
    imageAlt: "Prism UI responsive design system and component library",
    githubUrl: profile.socials.github,
    liveUrl: "https://rithesh-portfolio-mu.vercel.app/#projects",
  },
  {
    id: "project-3",
    indexLabel: "03",
    year: "2026",
    shortTitle: "PulseOps",
    category: "Full Stack · Real-Time Analytics",
    title: "PulseOps — Real-Time Deployment & API Analytics.",
    story:
      "Engineered a full-stack telemetry dashboard with React, Node.js, and Express.js to monitor endpoint latency, error spikes, and sprint velocity in real time. Focused on high-contrast data legibility and low-overhead queries under load.",
    metricPill: "2026 · Real-Time Telemetry",
    architecture:
      "Express.js ingestion middleware records request durations and status codes into indexed MongoDB time buckets and SQL reporting views, streaming lightweight aggregates to a memoized React dashboard.",
    highlights: [
      "Express.js telemetry endpoints aggregating latency percentiles, error spikes, and uptime metrics.",
      "Interactive React dashboard panels tracking endpoint health and sprint velocity side by side.",
      "Structured MongoDB/SQL query optimization keeping dashboard updates crisp and responsive.",
    ],
    tech: ["React", "Node.js", "Express.js", "MongoDB", "SQL"],
    image: "/project-2.webp",
    imageAlt: "PulseOps real-time deployment and API analytics dashboard",
    githubUrl: profile.socials.github,
    liveUrl: "https://rithesh-portfolio-mu.vercel.app/#projects",
  },
  {
    id: "project-4",
    indexLabel: "04",
    year: "2026",
    shortTitle: "CloudMesh",
    category: "Backend & DevOps · Cloud Architecture",
    title: "CloudMesh — Automated Microservices & CI/CD Pipeline.",
    story:
      "Architected a containerized microservice stack using Node.js, MongoDB, and Docker, orchestrated with Kubernetes on AWS. Automated Jenkins pipelines validate builds, enforce rolling health checks, and ship updates with zero downtime.",
    metricPill: "2026 · AWS + K8s",
    architecture:
      "Multi-container Docker workloads run behind Kubernetes readiness/liveness probes and horizontal autoscaling rules on AWS, triggered automatically on main-branch merges through declarative Jenkins stages.",
    highlights: [
      "Multi-service Docker container setup orchestrated with Kubernetes deployments and health probes.",
      "Automated Jenkins CI/CD build, test, and rollout pipelines targeting AWS infrastructure.",
      "Centralized logging and service status endpoints ensuring resilient production scaling.",
    ],
    tech: ["Node.js", "MongoDB", "Docker", "Kubernetes", "AWS", "Jenkins"],
    image: "/project-4.webp",
    imageAlt: "CloudMesh automated microservices and CI/CD pipeline",
    githubUrl: profile.socials.github,
    liveUrl: "https://rithesh-portfolio-mu.vercel.app/#projects",
  },
];

export type ProjectsProps = {
  withHeadline?: boolean;
  viewMoreVisible?: boolean;
};

export function Projects({
  withHeadline = false,
  viewMoreVisible = false,
}: ProjectsProps): ReactNode {
  const items = viewMoreVisible ? PROJECTS.slice(0, 4) : PROJECTS;
  const reducedMotion = Boolean(useReducedMotion());
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const totalLabel = String(items.length).padStart(2, "0");

  return (
    <section
      id="projects"
      className="relative w-full scroll-mt-20 overflow-x-clip py-12 sm:py-16 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-12">
        {withHeadline ? (
          <div className="mb-16 sm:mb-20 lg:mb-24">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <motion.h2
                initial={
                  reducedMotion
                    ? BLUEPRINT_REVEAL_ACTIVE
                    : BLUEPRINT_REVEAL_INITIAL
                }
                whileInView={BLUEPRINT_REVEAL_ACTIVE}
                viewport={BLUEPRINT_VIEWPORT}
                transition={{
                  duration: reducedMotion ? 0 : 0.5,
                  ease: BLUEPRINT_EASE,
                }}
                className="text-foreground font-serif text-[2.5rem] leading-[1.06] font-medium tracking-tight will-change-transform sm:text-[3rem] lg:text-[3.5rem]"
              >
                My projects
              </motion.h2>
              <motion.p
                initial={
                  reducedMotion
                    ? BLUEPRINT_REVEAL_ACTIVE
                    : BLUEPRINT_REVEAL_INITIAL
                }
                whileInView={BLUEPRINT_REVEAL_ACTIVE}
                viewport={BLUEPRINT_VIEWPORT}
                transition={{
                  duration: reducedMotion ? 0 : 0.5,
                  delay: reducedMotion ? 0 : 0.04,
                  ease: BLUEPRINT_EASE,
                }}
                className="text-muted-foreground max-w-[42ch] text-base leading-[1.6] tracking-tight will-change-transform sm:text-lg"
              >
                From playful experiments to cloud-native systems — each build
                layered with depth, clean interfaces, and real engineering
                craft.
              </motion.p>
            </div>
          </div>
        ) : null}

        <div className="flex flex-col">
          {items.map((project, index) => (
            <ProjectDepthShowcase
              key={project.id}
              project={project}
              totalLabel={totalLabel}
              reverseOnDesktop={index % 2 === 1}
              reducedMotion={reducedMotion}
              priority={index < 2}
              dividerIndex={index > 0 ? index - 1 : null}
              onSelect={() => setSelectedProject(project)}
            />
          ))}
        </div>

        {viewMoreVisible ? (
          <div className="mt-12 flex justify-center">
            <Link
              href="/projects"
              className="focus-ring group bg-surface text-foreground hover:bg-surface-subtle dark:bg-background inline-flex cursor-pointer items-center gap-2 rounded-xl border border-black/12 px-5 py-2.5 text-sm font-medium transition-colors dark:border-white/12 dark:hover:bg-white/5"
            >
              View all projects
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        ) : null}
      </div>

      <ProjectModal
        project={selectedProject}
        totalLabel={totalLabel}
        reducedMotion={reducedMotion}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

function ProjectDepthShowcase({
  project,
  totalLabel,
  reverseOnDesktop,
  reducedMotion,
  priority,
  dividerIndex,
  onSelect,
}: {
  project: Project;
  totalLabel: string;
  reverseOnDesktop: boolean;
  reducedMotion: boolean;
  priority: boolean;
  dividerIndex: number | null;
  onSelect: () => void;
}): ReactNode {
  const rowRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });

  const buildProgress = useBlueprintProgress(rowRef);
  const sequenceProgress = useSpring(buildProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.8,
  });
  const stageOpacity = useTransform(buildProgress, [0.05, 0.48], [0, 1], {
    clamp: true,
  });
  const stageScale = useTransform(buildProgress, [0.08, 0.68], [0.96, 1], {
    clamp: true,
  });
  const stageY = useTransform(buildProgress, [0.05, 0.68], [28, 0], {
    clamp: true,
  });
  const mediaClip = useTransform(
    sequenceProgress,
    [PROJECT_IMAGE_REVEAL_START, PROJECT_IMAGE_REVEAL_END],
    ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"],
    { clamp: true }
  );
  const floatOpacity = useTransform(buildProgress, [0.42, 0.9], [0, 1], {
    clamp: true,
  });
  const floatScale = useTransform(buildProgress, [0.42, 0.9], [0.96, 1], {
    clamp: true,
  });

  // 4-layer depth vertical parallax ranges tied directly to scrollYProgress
  const layer1Y = useTransform(scrollYProgress, [0, 1], [25, -25]);
  const layer2Scale = useTransform(scrollYProgress, [0, 0.45, 1], [0.96, 1, 1]);
  const layer3Y = useTransform(scrollYProgress, [0, 1], [45, -45]);
  const layer4Y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  // Subtle spring-damped mouse tilt for the 3D stage and foreground metric pill
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltRotateX = useSpring(
    useTransform(pointerY, [-0.5, 0.5], [4.5, -4.5]),
    { stiffness: 220, damping: 24 }
  );
  const tiltRotateY = useSpring(
    useTransform(pointerX, [-0.5, 0.5], [-5.5, 5.5]),
    { stiffness: 220, damping: 24 }
  );
  const badgeShiftX = useSpring(useTransform(pointerX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 220,
    damping: 24,
  });
  const badgeShiftY = useSpring(useTransform(pointerY, [-0.5, 0.5], [-6, 6]), {
    stiffness: 220,
    damping: 24,
  });

  const handleMouseMove = (event: MouseEvent<HTMLButtonElement>): void => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(relX);
    pointerY.set(relY);
  };

  const handleMouseLeave = (): void => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <>
      {dividerIndex !== null ? (
        <ScrollBloomingDivider
          index={dividerIndex}
          progress={sequenceProgress}
          reducedMotion={reducedMotion}
        />
      ) : null}
      <article
        ref={rowRef}
        className="grid grid-cols-1 items-center gap-8 py-8 md:grid-cols-12 md:gap-10 md:py-10 lg:gap-12 lg:py-12"
      >
        {/* 4-Layer 3D Depth Parallax Stage */}
        <div
          className={`md:col-span-6 ${
            reverseOnDesktop ? "md:order-2" : "md:order-1"
          }`}
        >
          <div
            className="px-2 py-5 sm:px-5 sm:py-7 lg:px-6"
            style={{ perspective: "1100px" }}
          >
            <motion.button
              type="button"
              onClick={onSelect}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              aria-label={`Open project story for ${project.shortTitle}`}
              data-cursor="project"
              style={{
                rotateX: reducedMotion ? 0 : tiltRotateX,
                rotateY: reducedMotion ? 0 : tiltRotateY,
                transformStyle: "preserve-3d",
              }}
              className="focus-ring group relative block w-full cursor-pointer text-left will-change-transform"
            >
              {/* Layer 1: Back Architectural Dot-Grid & Ambient Glow (translateZ -40px, y: 25 -> -25) */}
              <motion.div
                aria-hidden="true"
                style={{
                  y: reducedMotion ? 0 : layer1Y,
                  opacity: reducedMotion ? 1 : stageOpacity,
                  transform: "translateZ(-40px)",
                }}
                className="pointer-events-none absolute -inset-3 rounded-[2rem] border border-black/8 bg-[radial-gradient(rgba(10,10,10,0.13)_1px,transparent_1px)] [background-size:16px_16px] shadow-inner will-change-transform sm:-inset-4 dark:border-white/10 dark:bg-[radial-gradient(rgba(255,255,255,0.14)_1px,transparent_1px)]"
              >
                <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_50%_40%,rgba(10,10,10,0.06),transparent_70%)] dark:bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.08),transparent_70%)]" />
              </motion.div>

              {/* Layer 2: Main Project Screen (Stage 2 scale 0.94->1 + Stage 3 clip-path curtain wipe) */}
              <motion.div
                style={{
                  opacity: reducedMotion ? 1 : stageOpacity,
                  scale: reducedMotion ? 1 : stageScale,
                  y: reducedMotion ? 0 : stageY,
                  transform: "translateZ(0px)",
                }}
                className="bg-surface-subtle relative overflow-hidden rounded-3xl shadow-[0_22px_50px_-14px_rgba(0,0,0,0.16)] ring-1 ring-black/10 transition-shadow duration-500 will-change-transform group-hover:shadow-[0_28px_60px_-14px_rgba(0,0,0,0.22)] dark:bg-neutral-900 dark:shadow-[0_24px_60px_-16px_rgba(0,0,0,0.75)] dark:ring-white/10"
              >
                <motion.div
                  style={{
                    scale: reducedMotion ? 1 : layer2Scale,
                    clipPath: reducedMotion ? "inset(0% 0% 0% 0%)" : mediaClip,
                  }}
                  className="relative w-full will-change-transform"
                >
                  <div
                    className="relative w-full"
                    style={{ aspectRatio: "16 / 10" }}
                  >
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      priority={priority}
                      sizes="(min-width: 1024px) 640px, 100vw"
                      className="object-cover transition-[filter,transform] duration-500 group-hover:scale-[1.025] dark:brightness-95 dark:group-hover:brightness-100"
                    />
                  </div>
                </motion.div>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-black/10 ring-inset dark:ring-white/10"
                />
              </motion.div>

              {/* Layer 3: Floating Project-Specific UI Component Card (bottom-left, y: 45 -> -45) */}
              <motion.div
                aria-hidden="true"
                style={{
                  y: reducedMotion ? 0 : layer3Y,
                  opacity: reducedMotion ? 1 : floatOpacity,
                  scale: reducedMotion ? 1 : floatScale,
                  transform: "translateZ(26px)",
                }}
                className="pointer-events-none absolute -bottom-4 -left-1.5 z-10 w-[212px] will-change-transform sm:-bottom-5 sm:-left-5 sm:w-[244px]"
              >
                <FloatingProjectSnippet projectId={project.id} />
              </motion.div>

              {/* Layer 4: Foreground Metric / Year Pill (top-right, y: 60 -> -60 + extra mouse-tilt) */}
              <motion.div
                aria-hidden="true"
                style={{
                  y: reducedMotion ? 0 : layer4Y,
                  opacity: reducedMotion ? 1 : floatOpacity,
                  scale: reducedMotion ? 1 : floatScale,
                  transform: "translateZ(46px)",
                }}
                className="pointer-events-none absolute -top-3 -right-1.5 z-20 will-change-transform sm:-top-4 sm:-right-4"
              >
                <motion.div
                  style={{
                    x: reducedMotion ? 0 : badgeShiftX,
                    y: reducedMotion ? 0 : badgeShiftY,
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-black/12 bg-white/92 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wide text-[#0A0A0A] shadow-[0_12px_28px_-8px_rgba(0,0,0,0.18)] backdrop-blur-md dark:border-white/18 dark:bg-neutral-950/92 dark:text-[#F8F9FA] dark:shadow-[0_14px_32px_-8px_rgba(0,0,0,0.8)]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0A0A0A] dark:bg-white" />
                  <span>{project.metricPill}</span>
                </motion.div>
              </motion.div>
            </motion.button>
          </div>
        </div>

        {/* Editorial Copy Column — Stage 4 staggered rise on scroll */}
        <div
          className={`flex flex-col items-start justify-center gap-2.5 sm:gap-3 md:col-span-6 ${
            reverseOnDesktop ? "md:order-1" : "md:order-2"
          }`}
        >
          <motion.div
            initial={
              reducedMotion ? BLUEPRINT_REVEAL_ACTIVE : BLUEPRINT_REVEAL_INITIAL
            }
            whileInView={BLUEPRINT_REVEAL_ACTIVE}
            viewport={BLUEPRINT_VIEWPORT}
            transition={{
              duration: reducedMotion ? 0 : 0.45,
              delay: reducedMotion ? 0 : 0.04,
              ease: BLUEPRINT_EASE,
            }}
            className="flex flex-wrap items-center gap-2 will-change-transform"
          >
            <span className="text-foreground/70 font-mono text-xs font-semibold tracking-widest tabular-nums">
              {project.indexLabel} / {totalLabel}
            </span>
            <span className="h-3 w-px bg-black/15 dark:bg-white/15" />
            <span className="text-muted-foreground text-xs font-medium tracking-tight">
              {project.category}
            </span>
          </motion.div>

          <motion.h3
            initial={
              reducedMotion ? BLUEPRINT_REVEAL_ACTIVE : BLUEPRINT_REVEAL_INITIAL
            }
            whileInView={BLUEPRINT_REVEAL_ACTIVE}
            viewport={BLUEPRINT_VIEWPORT}
            transition={{
              duration: reducedMotion ? 0 : 0.45,
              delay: reducedMotion ? 0 : 0.08,
              ease: BLUEPRINT_EASE,
            }}
            className="text-foreground text-[1.35rem] leading-[1.25] font-medium tracking-tight will-change-transform sm:text-[1.5rem] lg:text-[1.7rem]"
          >
            {project.title}
          </motion.h3>

          <motion.p
            initial={
              reducedMotion ? BLUEPRINT_REVEAL_ACTIVE : BLUEPRINT_REVEAL_INITIAL
            }
            whileInView={BLUEPRINT_REVEAL_ACTIVE}
            viewport={BLUEPRINT_VIEWPORT}
            transition={{
              duration: reducedMotion ? 0 : 0.45,
              delay: reducedMotion ? 0 : 0.12,
              ease: BLUEPRINT_EASE,
            }}
            className="text-muted-foreground text-base leading-[1.6] tracking-tight will-change-transform sm:text-[17px] lg:text-lg"
          >
            {project.story}
          </motion.p>

          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {project.tech.map((tag, tagIndex) => (
              <motion.span
                key={tag}
                initial={
                  reducedMotion
                    ? BLUEPRINT_REVEAL_ACTIVE
                    : BLUEPRINT_REVEAL_INITIAL
                }
                whileInView={BLUEPRINT_REVEAL_ACTIVE}
                viewport={BLUEPRINT_VIEWPORT}
                transition={{
                  duration: reducedMotion ? 0 : 0.4,
                  delay: reducedMotion ? 0 : 0.14 + tagIndex * 0.04,
                  ease: BLUEPRINT_EASE,
                }}
                className="bg-surface text-foreground/85 rounded-full border border-black/10 px-3 py-1 text-[13px] font-medium tracking-tight will-change-transform sm:px-3.5 sm:text-sm dark:border-white/10 dark:bg-white/5"
              >
                {tag}
              </motion.span>
            ))}
          </div>

          <motion.button
            type="button"
            onClick={onSelect}
            initial={
              reducedMotion ? BLUEPRINT_REVEAL_ACTIVE : BLUEPRINT_REVEAL_INITIAL
            }
            whileInView={BLUEPRINT_REVEAL_ACTIVE}
            viewport={BLUEPRINT_VIEWPORT}
            whileHover={reducedMotion ? {} : { x: 2 }}
            whileTap={reducedMotion ? {} : { scale: 0.98 }}
            transition={{
              duration: reducedMotion ? 0 : 0.45,
              delay: reducedMotion ? 0 : 0.24,
              ease: BLUEPRINT_EASE,
            }}
            className="focus-ring group bg-surface text-foreground hover:bg-surface-subtle mt-1 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-black/12 px-5 py-3 text-sm font-medium shadow-[0_6px_18px_-8px_rgba(0,0,0,0.12)] transition-colors will-change-transform hover:border-black/25 sm:text-base dark:border-white/12 dark:bg-white/[0.04] dark:hover:border-white/25 dark:hover:bg-white/[0.08]"
          >
            <span>View project story</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </motion.button>
        </div>
      </article>
    </>
  );
}

function FloatingProjectSnippet({
  projectId,
}: {
  projectId: ProjectId;
}): ReactNode {
  const cardBase =
    "rounded-2xl border border-black/12 bg-white/88 p-3 text-[#0A0A0A] shadow-[0_18px_36px_-10px_rgba(0,0,0,0.2)] backdrop-blur-xl dark:border-white/15 dark:bg-neutral-950/88 dark:text-[#F8F9FA] dark:shadow-[0_18px_40px_-10px_rgba(0,0,0,0.85)]";

  switch (projectId) {
    case "project-1":
      return (
        <div className={cardBase}>
          <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium">
            <span className="inline-flex items-center gap-1 font-semibold">
              <Star className="h-3 w-3 fill-current" />
              4.9
            </span>
            <span className="font-mono text-[10px] text-neutral-500 dark:text-neutral-400">
              YELP FUSION
            </span>
          </div>
          <div className="flex flex-wrap gap-1">
            <span className="rounded-full bg-[#0A0A0A] px-2 py-0.5 text-[10px] font-medium text-white dark:bg-white dark:text-[#0A0A0A]">
              Open Now
            </span>
            <span className="rounded-full border border-black/12 px-2 py-0.5 text-[10px] text-neutral-600 dark:border-white/15 dark:text-neutral-300">
              $$
            </span>
            <span className="rounded-full border border-black/12 px-2 py-0.5 text-[10px] text-neutral-600 dark:border-white/15 dark:text-neutral-300">
              Top Rated
            </span>
          </div>
        </div>
      );

    case "project-2":
      return (
        <div className={cardBase}>
          <div className="mb-2 flex items-center justify-between text-[11px] font-medium">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Layers className="h-3 w-3" />
              Tokens
            </span>
            <span className="font-mono text-[10px] text-neutral-500 dark:text-neutral-400">
              8px grid
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-4 w-4 rounded-full border border-black/15 bg-[#0A0A0A]" />
            <span className="h-4 w-4 rounded-full border border-black/15 bg-[#52525B]" />
            <span className="h-4 w-4 rounded-full border border-black/15 bg-[#D4D4D8]" />
            <span className="h-4 w-4 rounded-full border border-black/15 bg-[#F8F9FA]" />
            <span className="ml-auto font-mono text-[10px] text-neutral-500 dark:text-neutral-400">
              AA
            </span>
          </div>
        </div>
      );

    case "project-3":
      return (
        <div className={cardBase}>
          <div className="mb-1.5 flex items-center justify-between text-[11px]">
            <span className="font-mono font-semibold">p95 · 18ms</span>
            <span className="font-mono text-[10px] text-neutral-500 dark:text-neutral-400">
              99.98%
            </span>
          </div>
          <div className="flex h-6 items-end gap-1">
            {[42, 65, 50, 82, 58, 92, 68, 76, 48, 86].map((pct, i) => (
              <span
                key={i}
                style={{ height: `${pct}%` }}
                className="flex-1 rounded-sm bg-[#0A0A0A]/80 dark:bg-white/80"
              />
            ))}
          </div>
        </div>
      );

    case "project-4":
      return (
        <div className={cardBase}>
          <div className="mb-1.5 flex items-center justify-between text-[11px]">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <CheckCircle2 className="h-3 w-3" />
              3/3 Pods Ready
            </span>
            <span className="font-mono text-[10px] text-neutral-500 dark:text-neutral-400">
              us-east-1
            </span>
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] text-neutral-600 dark:text-neutral-300">
            <span>Docker · K8s</span>
            <span>CI/CD Passed</span>
          </div>
        </div>
      );
  }
}

const BLOOM_MILESTONES = [
  { xPct: "20%", yPct: "28.125%", at: 0.24 },
  { xPct: "42.5%", yPct: "71.875%", at: 0.44 },
  { xPct: "66.25%", yPct: "28.125%", at: 0.64 },
  { xPct: "87.5%", yPct: "59.375%", at: 0.82 },
] as const;

function ScrollBloomingDivider({
  index,
  progress,
  reducedMotion,
}: {
  index: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}): ReactNode {
  const isRightToLeft = index % 2 === 1;
  const milestones = isRightToLeft
    ? [...BLOOM_MILESTONES]
        .reverse()
        .map((node) => ({ ...node, at: 1 - node.at }))
    : [...BLOOM_MILESTONES];
  const orderedNodes = milestones.map((node) => ({
    ...node,
    at:
      BRANCH_REVEAL_START + (BRANCH_REVEAL_END - BRANCH_REVEAL_START) * node.at,
  }));
  const wrapperOpacity = useTransform(
    progress,
    [BRANCH_REVEAL_START, BRANCH_REVEAL_START + 0.14],
    [0, 1],
    {
      clamp: true,
    }
  );
  const stemLength = useTransform(
    progress,
    [BRANCH_REVEAL_START, BRANCH_REVEAL_END],
    [0, 1],
    { clamp: true }
  );
  const stemOffset = useTransform(stemLength, [0, 1], [1, 0]);
  const dotX = useTransform(
    progress,
    [BRANCH_REVEAL_START, BRANCH_REVEAL_END],
    isRightToLeft ? [800, 0] : [0, 800],
    { clamp: true }
  );
  const dotOpacity = useTransform(
    progress,
    [BRANCH_REVEAL_START, BRANCH_REVEAL_START + 0.14],
    [0, 1],
    { clamp: true }
  );

  return (
    <motion.div
      aria-hidden="true"
      style={{ opacity: reducedMotion ? 1 : wrapperOpacity }}
      className="text-foreground relative my-6 h-16 w-full select-none sm:my-10 sm:h-20"
    >
      {/* Monochrome Self-Drawing Architectural Branch */}
      <svg
        viewBox="0 0 800 64"
        preserveAspectRatio="none"
        className="h-full w-full overflow-visible"
      >
        <motion.path
          d="M 0 32 C 80 32, 110 18, 160 18 C 210 18, 270 46, 340 46 C 410 46, 460 18, 530 18 C 600 18, 650 38, 700 38 C 740 38, 770 32, 800 32"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.55"
          strokeWidth="1.5"
          strokeLinecap="round"
          style={{
            pathLength: reducedMotion ? 1 : stemLength,
            pathOffset: reducedMotion || !isRightToLeft ? 0 : stemOffset,
          }}
        />
        <motion.circle
          cx={reducedMotion ? 400 : dotX}
          cy="8"
          r="2.75"
          fill="currentColor"
          style={{ opacity: reducedMotion ? 1 : dotOpacity }}
        />
      </svg>

      {/* 3-Stage Geometric Bloom Nodes */}
      {orderedNodes.map((node) => (
        <GeometricBloomNode
          key={node.xPct}
          xPct={node.xPct}
          yPct={node.yPct}
          milestone={node.at}
          scrollYProgress={progress}
          reducedMotion={reducedMotion}
        />
      ))}
    </motion.div>
  );
}

function GeometricBloomNode({
  xPct,
  yPct,
  milestone,
  scrollYProgress,
  reducedMotion,
}: {
  xPct: string;
  yPct: string;
  milestone: number;
  scrollYProgress: MotionValue<number>;
  reducedMotion: boolean;
}): ReactNode {
  const start = Math.max(0, milestone - 0.1);
  const end = Math.min(1, milestone + 0.1);
  const scale = useTransform(scrollYProgress, [start, end], [0, 1], {
    clamp: true,
  });
  const rotate = useTransform(scrollYProgress, [start, end], [-45, 0], {
    clamp: true,
  });
  const petalOpacity = useTransform(scrollYProgress, [start, end], [0, 1], {
    clamp: true,
  });

  return (
    <motion.div
      style={{
        left: xPct,
        top: yPct,
        x: "-50%",
        y: "-50%",
        scale: reducedMotion ? 1 : scale,
        rotate: reducedMotion ? 0 : rotate,
      }}
      className="pointer-events-none absolute flex h-8 w-8 items-center justify-center will-change-transform"
    >
      <svg viewBox="0 0 32 32" className="h-full w-full overflow-visible">
        {/* Outer Diamond Halo */}
        <motion.path
          d="M16 3 L20 12 L29 16 L20 20 L16 29 L12 20 L3 16 L12 12 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          style={{ opacity: reducedMotion ? 1 : petalOpacity }}
        />
        {/* Inner Cross Spark */}
        <motion.path
          d="M16 7 L17.5 14.5 L25 16 L17.5 17.5 L16 25 L14.5 17.5 L7 16 L14.5 14.5 Z"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="0.9"
          style={{ opacity: reducedMotion ? 1 : petalOpacity }}
        />
        {/* Center Seed Dot */}
        <circle cx="16" cy="16" r="2.2" fill="currentColor" />
      </svg>
    </motion.div>
  );
}

function ProjectModal({
  project,
  totalLabel,
  reducedMotion,
  onClose,
}: {
  project: Project | null;
  totalLabel: string;
  reducedMotion: boolean;
  onClose: () => void;
}): ReactNode {
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, project]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="project-modal-backdrop"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? {} : { opacity: 0 }}
          transition={{ duration: 0.24, ease: EASE }}
          onClick={onClose}
          className="fixed inset-0 z-[10005] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm sm:p-6 dark:bg-black/75"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? {} : { opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.28, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="text-foreground relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-black/10 bg-white/95 p-5 shadow-2xl backdrop-blur-xl sm:p-7 dark:border-white/15 dark:bg-neutral-950/95"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project story"
              className="focus-ring bg-surface-subtle text-foreground/80 hover:text-foreground absolute top-4 right-4 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-black/10 transition-colors dark:border-white/12 dark:bg-white/10"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div
              className="bg-surface-subtle relative mb-5 w-full overflow-hidden rounded-2xl ring-1 ring-black/10 ring-inset dark:bg-white/5 dark:ring-white/10"
              style={{ aspectRatio: "16 / 10" }}
            >
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 640px"
                className="object-cover"
              />
            </div>

            <div className="mb-3 flex flex-wrap items-center gap-2.5">
              <span className="text-foreground/75 font-mono text-xs font-medium tracking-widest tabular-nums">
                {project.indexLabel} / {totalLabel}
              </span>
              <span className="bg-surface-subtle text-muted-foreground rounded-full border border-black/10 px-2.5 py-0.5 text-[11px] font-medium dark:border-white/12 dark:bg-white/5">
                {project.metricPill}
              </span>
              <span className="text-muted-foreground text-xs">
                {project.category}
              </span>
            </div>

            <h3
              id="project-modal-title"
              className="text-foreground text-[1.45rem] leading-[1.2] font-medium tracking-tight sm:text-[1.75rem]"
            >
              {project.title}
            </h3>

            <p className="text-muted-foreground mt-4 text-base leading-relaxed sm:text-lg">
              {project.story}
            </p>

            <div className="bg-surface-subtle/70 mt-5 rounded-2xl border border-black/8 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <h4 className="text-foreground/80 mb-1.5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Architecture Notes
              </h4>
              <p className="text-muted-foreground text-[15px] leading-relaxed sm:text-base">
                {project.architecture}
              </p>
            </div>

            <div className="mt-5">
              <h4 className="text-foreground/75 mb-2 text-xs font-semibold tracking-wider uppercase">
                Design &amp; Engineering Highlights
              </h4>
              <ul className="text-muted-foreground space-y-2 text-[15px] leading-relaxed sm:text-base">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="bg-foreground/50 mt-2 h-1 w-1 shrink-0 rounded-full"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.tech.map((tag) => (
                <span
                  key={tag}
                  className="bg-surface-subtle text-foreground/85 rounded-full border border-black/10 px-3 py-1 text-[12px] font-medium dark:border-white/10 dark:bg-white/5"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-black/8 pt-5 dark:border-white/10">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex items-center gap-2 rounded-xl border border-[#0A0A0A] bg-[#0A0A0A] px-4 py-2.5 text-sm font-medium text-[#F8F9FA] transition-colors hover:bg-neutral-800 dark:border-white/15 dark:bg-white dark:text-[#0A0A0A] dark:hover:bg-neutral-200"
              >
                Live Demo
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring bg-surface text-foreground hover:bg-surface-subtle inline-flex items-center gap-2 rounded-xl border border-black/15 px-4 py-2.5 text-sm font-medium transition-colors dark:border-white/15 dark:bg-white/5 dark:hover:bg-white/10"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
