"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import Image from "next/image";
import {
  useCallback,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent,
  type ReactNode,
  type RefObject,
} from "react";
import {
  BLUEPRINT_EASE,
  BLUEPRINT_VIEWPORT,
} from "@/components/ui/blueprint-reveal";

const PHOTOS = [
  {
    id: "a",
    rotate: -3,
    src: "/polaroid-1.webp",
    alt: "Rithesh Kumar waving at his desk",
  },
  {
    id: "b",
    rotate: 2,
    src: "/polaroid-2.webp",
    alt: "Minimalist desk workspace with laptop and lamp",
  },
  {
    id: "c",
    rotate: -2,
    src: "/polaroid-3.webp",
    alt: "My Go-To Stack: React, Node.js, Figma, Docker, AWS, MongoDB",
  },
  {
    id: "d",
    rotate: 3,
    src: "/polaroid-4.webp",
    alt: "Kanchipuram, India — IST (UTC+5:30), Open to Remote",
  },
  {
    id: "e",
    rotate: -2.5,
    src: "/polaroid-5-v2.webp",
    alt: "B.E. Computer Science at Madras Engineering College",
  },
  {
    id: "f",
    rotate: 2,
    src: "/polaroid-6-v2.webp",
    alt: "Off-Duty Mode: Filter Coffee, Lo-Fi and Gaming",
  },
] as const;

const SPRING = {
  type: "spring",
  stiffness: 220,
  damping: 26,
  mass: 0.7,
} as const;

function subscribeMobileQuery(callback: () => void): () => void {
  const mql = window.matchMedia("(max-width: 767px)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getMobileSnapshot(): boolean {
  return window.matchMedia("(max-width: 767px)").matches;
}

function getMobileServerSnapshot(): boolean {
  return false;
}

function CollectorCard({
  photo,
  index,
  reducedMotion,
  isDraggable,
  constraintsRef,
  stackZ,
  onBringToFront,
}: {
  photo: (typeof PHOTOS)[number];
  index: number;
  reducedMotion: boolean | null;
  isDraggable: boolean;
  constraintsRef: RefObject<HTMLDivElement | null>;
  stackZ: number;
  onBringToFront: (id: string) => void;
}): ReactNode {
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const counterRotate = useMotionValue(0);
  const lift = useMotionValue(0);
  const scale = useMotionValue(1);
  const spotlight = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 240, damping: 22 });
  const springRotateY = useSpring(rotateY, { stiffness: 240, damping: 22 });
  const springCounterRotate = useSpring(counterRotate, {
    stiffness: 240,
    damping: 22,
  });
  const springLift = useSpring(lift, { stiffness: 240, damping: 22 });
  const springScale = useSpring(scale, { stiffness: 240, damping: 22 });
  const springSpotlight = useSpring(spotlight, {
    stiffness: 240,
    damping: 28,
  });

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>): void => {
    if (reducedMotion || event.pointerType !== "mouse" || dragging) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;

    setHovered(true);
    rotateX.set((0.5 - y) * 16);
    rotateY.set((x - 0.5) * 16);
    counterRotate.set(-photo.rotate);
    lift.set(-6);
    scale.set(1.07);
    spotlight.set(1);
    event.currentTarget.style.setProperty("--spot-x", `${x * 100}%`);
    event.currentTarget.style.setProperty("--spot-y", `${y * 100}%`);
  };

  const handlePointerLeave = (): void => {
    setHovered(false);
    if (dragging) return;
    rotateX.set(0);
    rotateY.set(0);
    counterRotate.set(0);
    lift.set(0);
    scale.set(1);
    spotlight.set(0);
  };

  const handleDragStart = (): void => {
    setDragging(true);
    onBringToFront(photo.id);
    rotateX.set(0);
    rotateY.set(0);
    counterRotate.set(-photo.rotate);
    lift.set(-8);
    scale.set(1.08);
    spotlight.set(0.6);
  };

  const handleDragEnd = (): void => {
    setDragging(false);
    counterRotate.set(0);
    lift.set(0);
    scale.set(1);
    spotlight.set(0);
  };

  const effectiveZ = dragging
    ? stackZ + 50
    : Math.max(stackZ, hovered ? 20 : 1);

  return (
    <motion.div
      className="collector-card-entry"
      style={{ zIndex: effectiveZ }}
      custom={index}
      variants={{
        hidden: {
          opacity: 0,
          scale: 0.96,
          y: 28,
          rotate: photo.rotate + (index % 2 ? -7 : 7),
        },
        visible: {
          opacity: 1,
          scale: 1,
          y: 0,
          rotate: photo.rotate,
          transition: { ...SPRING, delay: index * 0.06 },
        },
      }}
    >
      <motion.div
        className={
          isDraggable
            ? "collector-card cursor-grab active:cursor-grabbing"
            : "collector-card"
        }
        data-cursor="drag"
        onPointerDown={() => onBringToFront(photo.id)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        {...(isDraggable
          ? {
              drag: true,
              dragConstraints: constraintsRef,
              dragElastic: 0.2,
              dragMomentum: true,
              dragTransition: {
                power: 0.42,
                timeConstant: 240,
                bounceStiffness: 260,
                bounceDamping: 22,
              },
              onDragStart: handleDragStart,
              onDragEnd: handleDragEnd,
            }
          : {})}
        style={{
          rotateX: springRotateX,
          rotateY: springRotateY,
          rotate: springCounterRotate,
          y: springLift,
          scale: springScale,
          transformPerspective: 900,
        }}
      >
        <motion.span
          aria-hidden="true"
          className="collector-card-spotlight"
          style={{ opacity: springSpotlight }}
        />
        <motion.span
          className="collector-card-image"
          variants={
            reducedMotion
              ? {}
              : {
                  hidden: { clipPath: "inset(100% 0% 0% 0%)" },
                  visible: {
                    clipPath: "inset(0% 0% 0% 0%)",
                    transition: {
                      duration: 0.58,
                      delay: index * 0.06 + 0.1,
                      ease: BLUEPRINT_EASE,
                    },
                  },
                }
          }
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 767px) 68vw, (max-width: 1100px) 16vw, 205px"
            draggable={false}
            className="object-cover select-none"
          />
        </motion.span>
      </motion.div>
    </motion.div>
  );
}

export function PolaroidStrip(): ReactNode {
  const stripRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const isMobile = useSyncExternalStore(
    subscribeMobileQuery,
    getMobileSnapshot,
    getMobileServerSnapshot
  );
  const topZRef = useRef(25);
  const [zMap, setZMap] = useState<Record<string, number>>({});
  const { scrollYProgress } = useScroll({
    target: stripRef,
    offset: ["start end", "end start"],
  });
  const horizontalTravel = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const smoothTravel = useSpring(horizontalTravel, {
    stiffness: 70,
    damping: 30,
    mass: 0.8,
  });
  const subtleTilt = useTransform(scrollYProgress, [0, 1], [1, -1]);
  const smoothTilt = useSpring(subtleTilt, {
    stiffness: 70,
    damping: 30,
    mass: 0.8,
  });

  const bringToFront = useCallback((id: string): void => {
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setZMap((prev) => (prev[id] === nextZ ? prev : { ...prev, [id]: nextZ }));
  }, []);

  const isDraggable = !reducedMotion && !isMobile;

  return (
    <div className="collector-strip-shell py-1 md:py-2" ref={stripRef}>
      <motion.div
        className="collector-strip"
        style={{
          x: reducedMotion || isMobile ? 0 : smoothTravel,
          rotate: reducedMotion || isMobile ? 0 : smoothTilt,
        }}
        initial={reducedMotion ? "visible" : "hidden"}
        {...(reducedMotion ? {} : { whileInView: "visible" })}
        viewport={BLUEPRINT_VIEWPORT}
      >
        {PHOTOS.map((photo, index) => (
          <CollectorCard
            key={photo.id}
            photo={photo}
            index={index}
            reducedMotion={reducedMotion}
            isDraggable={isDraggable}
            constraintsRef={stripRef}
            stackZ={zMap[photo.id] ?? 1}
            onBringToFront={bringToFront}
          />
        ))}
      </motion.div>
    </div>
  );
}
