"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Folder,
  Network,
  Utensils,
} from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";
import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type PointerEvent,
  type ReactNode,
} from "react";

import { FadeIn } from "@/components/ui/motion-primitives";

const EASE = [0.22, 1, 0.36, 1] as const;

type Project = {
  id: string;
  icon: ComponentType<{ className?: string }>;
  iconLabel: string;
  title: string;
  description: string;
  meta: string;
  imageRatio: number;
  image: string;
  imageAlt: string;
};

const PROJECTS: Project[] = [
  {
    id: "project-1",
    icon: Utensils,
    iconLabel: "Project 01",
    title: "eatsome. — Restaurant browsing in React.js powered by the Yelp API.",
    description:
      "Featured project combining responsive UI design with React.js frontend development.",
    meta: "Coded & Designed · React.js",
    imageRatio: 16 / 10,
    image: "/project-1.webp",
    imageAlt: "eatsome restaurant browsing project preview",
  },
  {
    id: "project-2",
    icon: Folder,
    iconLabel: "Project 02",
    title: "Prism UI — Responsive Design System & Component Library.",
    description:
      "A scalable Figma design system and responsive HTML/CSS component kit built for seamless desktop, tablet, and mobile interfaces.",
    meta: "UI Design · 2026",
    imageRatio: 16 / 10,
    image: "/project-3.webp",
    imageAlt: "Prism UI responsive design system and component library",
  },
  {
    id: "project-3",
    icon: Code2,
    iconLabel: "Project 03",
    title: "PulseOps — Real-Time Deployment & API Analytics.",
    description:
      "A full-stack monitoring dashboard built with React and Node.js/Express to track API response times, database health, and team sprint progress in real time.",
    meta: "Full Stack · 2026",
    imageRatio: 16 / 10,
    image: "/project-2.webp",
    imageAlt: "PulseOps real-time deployment and API analytics dashboard",
  },
  {
    id: "project-4",
    icon: Network,
    iconLabel: "Project 04",
    title: "CloudMesh — Automated Microservices & CI/CD Pipeline.",
    description:
      "A containerized backend architecture powered by Node.js, MongoDB, and Docker, orchestrated via Kubernetes and deployed on AWS with live health monitoring.",
    meta: "Backend & DevOps · 2026",
    imageRatio: 16 / 10,
    image: "/project-4.webp",
    imageAlt: "CloudMesh automated microservices and CI/CD pipeline",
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
  const gridRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = (): void => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollY, scrollYProgress } = useScroll({
    target: gridRef,
    offset: ["start end", "end start"],
  });

  const scrollVelocity = useVelocity(scrollY);
  const rawSkewY = useTransform(scrollVelocity, [-2000, 0, 2000], [-2, 0, 2]);
  const skewY = useSpring(rawSkewY, { stiffness: 300, damping: 30 });

  const leftColY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const rightColY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <section id="projects" className="relative w-full scroll-mt-28">
      <div className="mx-auto w-full max-w-[1080px] px-4 sm:px-6 lg:px-8">
        {withHeadline ? (
          <FadeIn className="flex flex-col items-center gap-5 pt-0 pb-10 text-center sm:pt-2 sm:pb-12">
            <h2 className="font-serif text-[2.5rem] font-medium leading-[1.05] tracking-tight text-foreground md:text-[3rem] lg:text-[3.5rem]">
              My projects
            </h2>
            <p className="max-w-[33ch] text-[18px] leading-[1.45] tracking-tight text-muted-foreground sm:text-[20px]">
              From playful experiments to thoughtful systems, a look at the
              work I&rsquo;m proud to have shipped.
            </p>
          </FadeIn>
        ) : null}

        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-7"
        >
          {items.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              skewY={reducedMotion ? undefined : skewY}
              parallaxY={
                !reducedMotion && isDesktop
                  ? index % 2 === 0
                    ? leftColY
                    : rightColY
                  : undefined
              }
              reducedMotion={reducedMotion}
            />
          ))}
        </div>

        {viewMoreVisible ? (
          <div className="mt-12 flex justify-center sm:mt-16">
            <Link
              href="/projects"
              className="focus-ring group inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[rgba(10,10,10,0.12)] bg-surface px-5 py-2.5 text-sm font-medium text-foreground shadow-sm transition-colors hover:border-[rgba(10,10,10,0.25)] hover:bg-surface-subtle dark:border-foreground/8 dark:bg-background dark:shadow-none dark:hover:bg-foreground/5"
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
    </section>
  );
}

function ProjectCard({
  project,
  index,
  skewY,
  parallaxY,
  reducedMotion,
}: {
  project: Project;
  index: number;
  skewY?: MotionValue<number> | undefined;
  parallaxY?: MotionValue<number> | undefined;
  reducedMotion: boolean | null;
}): ReactNode {
  const Icon = project.icon;

  const handlePointerMove = (e: PointerEvent<HTMLElement>): void => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty("--spot-x", `${x}%`);
    e.currentTarget.style.setProperty("--spot-y", `${y}%`);
  };

  return (
    <motion.div
      style={
        reducedMotion
          ? {}
          : {
              ...(parallaxY ? { y: parallaxY } : {}),
              ...(skewY ? { skewY } : {}),
            }
      }
      className="h-full will-change-transform"
    >
      <motion.article
        initial={reducedMotion ? false : { opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.65,
          delay: reducedMotion ? 0 : Math.min(index * 0.08, 0.28),
          ease: EASE,
        }}
        onPointerMove={handlePointerMove}
        data-cursor="project"
        className="project-card group relative flex h-full cursor-pointer flex-col gap-4 overflow-hidden rounded-3xl border border-[rgba(10,10,10,0.08)] bg-surface p-3 sm:p-3.5 dark:border-white/10 dark:bg-background"
      >
        <span aria-hidden="true" className="project-card__spotlight" />

        <header className="relative z-10 flex items-center gap-2.5 px-1 pt-2">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[rgba(10,10,10,0.08)] bg-surface-subtle dark:border-foreground/10 dark:bg-background">
            <Icon className="h-3.5 w-3.5 text-foreground" aria-hidden="true" />
          </span>
          <span className="text-sm font-medium tracking-tight text-foreground">
            {project.iconLabel}
          </span>
          <ArrowUpRight
            className="ml-auto h-4 w-4 text-muted-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:text-foreground"
            aria-hidden="true"
          />
        </header>

        <motion.div
          initial={
            reducedMotion
              ? false
              : { clipPath: "inset(12% 0% 12% 0% round 16px)" }
          }
          whileInView={{ clipPath: "inset(0% 0% 0% 0% round 16px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.08, ease: EASE }}
          className="project-card__image relative z-10 w-full overflow-hidden rounded-2xl bg-surface-subtle ring-1 ring-[rgba(10,10,10,0.08)] dark:bg-foreground/5 dark:ring-foreground/5"
          style={{ aspectRatio: project.imageRatio }}
        >
          <motion.div
            initial={reducedMotion ? false : { scale: 1.15 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.08, ease: EASE }}
            className="h-full w-full will-change-transform"
          >
            <div className="project-card__image-inner">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(min-width: 1024px) 540px, (min-width: 768px) 45vw, 100vw"
                className="object-cover"
                priority={index < 2}
              />
            </div>
          </motion.div>
        </motion.div>

        <div className="relative z-10 flex flex-col gap-2.5 px-1 pb-1">
          <h3 className="text-[20px] font-medium leading-[1.2] tracking-tight text-foreground sm:text-[22px]">
            {project.title}
          </h3>
          <p className="text-[14px] leading-normal tracking-tight text-muted-foreground sm:text-[15px]">
            {project.description}
          </p>
        </div>

        <p className="relative z-10 mt-auto px-1 pb-2 text-[12px] tracking-tight text-muted-foreground">
          {project.meta}
        </p>
      </motion.article>
    </motion.div>
  );
}
