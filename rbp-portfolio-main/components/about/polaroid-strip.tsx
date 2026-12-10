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
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";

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

const SPRING = { stiffness: 120, damping: 18, mass: 0.7 };

function CollectorCard({
  photo,
  index,
  reducedMotion,
}: {
  photo: (typeof PHOTOS)[number];
  index: number;
  reducedMotion: boolean | null;
}): ReactNode {
  const [hovered, setHovered] = useState(false);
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
    if (reducedMotion || event.pointerType !== "mouse") return;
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
    rotateX.set(0);
    rotateY.set(0);
    counterRotate.set(0);
    lift.set(0);
    scale.set(1);
    spotlight.set(0);
  };

  return (
    <motion.div
      className="collector-card-entry"
      style={{ zIndex: hovered ? 20 : 1 }}
      custom={index}
      variants={{
        hidden: { opacity: 0, y: 38, rotate: photo.rotate + (index % 2 ? -7 : 7) },
        visible: {
          opacity: 1,
          y: 0,
          rotate: photo.rotate,
          transition: { ...SPRING, delay: index * 0.07 },
        },
      }}
    >
      <motion.div
        className="collector-card"
        data-cursor-hover
        data-cursor-shape="card"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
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
        <span className="collector-card-image">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 767px) 68vw, (max-width: 1100px) 16vw, 205px"
            draggable={false}
            className="select-none object-cover"
          />
        </span>
      </motion.div>
    </motion.div>
  );
}

export function PolaroidStrip(): ReactNode {
  const stripRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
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

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateIsMobile = (): void => setIsMobile(mediaQuery.matches);
    updateIsMobile();
    mediaQuery.addEventListener("change", updateIsMobile);
    return () => mediaQuery.removeEventListener("change", updateIsMobile);
  }, []);

  return (
    <div className="collector-strip-shell" ref={stripRef}>
      <motion.div
        className="collector-strip"
        style={{
          x: reducedMotion || isMobile ? 0 : smoothTravel,
          rotate: reducedMotion || isMobile ? 0 : smoothTilt,
        }}
        initial={reducedMotion ? false : "hidden"}
        {...(reducedMotion ? {} : { whileInView: "visible" })}
        viewport={{ once: true, amount: 0.2 }}
      >
        {PHOTOS.map((photo, index) => (
          <CollectorCard
            key={photo.id}
            photo={photo}
            index={index}
            reducedMotion={reducedMotion}
          />
        ))}
      </motion.div>
    </div>
  );
}
