"use client";

import { motion } from "motion/react";
import { useId, type ReactNode } from "react";

export function WavingHand({
  className = "h-6 w-6",
  animateFingers = false,
  waveDelay = 0,
}: {
  className?: string;
  animateFingers?: boolean;
  waveDelay?: number;
}): ReactNode {
  const uid = useId().replace(/:/g, "");
  const palmGradId = `hand-palm-${uid}`;
  const shadeGradId = `hand-shade-${uid}`;
  const sheenGradId = `hand-sheen-${uid}`;

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id={palmGradId}
          x1="16"
          y1="10"
          x2="50"
          y2="58"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFE19E" />
          <stop offset="48%" stopColor="#F8BC5B" />
          <stop offset="100%" stopColor="#E19234" />
        </linearGradient>
        <linearGradient
          id={shadeGradId}
          x1="28"
          y1="26"
          x2="48"
          y2="56"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#D67C23" stopOpacity="0" />
          <stop offset="100%" stopColor="#B85F16" stopOpacity="0.45" />
        </linearGradient>
        <radialGradient
          id={sheenGradId}
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(26 24) rotate(55) scale(18 14)"
        >
          <stop offset="0%" stopColor="#FFF5D6" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#FFF5D6" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Subtle motion-arc cues */}
      <path
        d="M11 22C11.5 17 14 13.5 17.5 11.5"
        stroke="#F6B554"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M49 12C52.5 14.5 54.5 18 55 22.5"
        stroke="#F6B554"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* Articulated palm & fingers with optional subtle secondary sway */}
      <motion.g
        animate={
          animateFingers
            ? { rotate: [0, 3.5, -2, 3, -1, 0] }
            : { rotate: 0 }
        }
        transition={{
          duration: 0.98,
          delay: waveDelay,
          ease: "easeInOut",
        }}
        style={{ transformOrigin: "36px 46px" }}
      >
        {/* Main sculpted hand silhouette: pinky -> ring -> middle -> index -> thumb -> palm */}
        <path
          d="M18.2 31.4C16.9 29.8 14.5 30 13.4 31.6C12.3 33.2 12.7 35.4 14.2 37.3L22.8 48.2C26.9 53.3 33.4 56 39.8 54.4C47.7 52.4 52.1 44.3 50.1 35.9L47.3 24.4C46.8 22.3 44.7 21 42.6 21.5C40.6 22 39.4 24 39.8 26L41.4 32.5L35.8 14.3C35.2 12.2 33 11 31 11.6C28.9 12.2 27.8 14.4 28.4 16.5L32.8 31L26.6 15.6C25.8 13.6 23.5 12.7 21.6 13.5C19.6 14.3 18.7 16.6 19.5 18.6L25.6 33.6L20.1 22.5C19.2 20.6 16.9 19.8 15 20.7C13.1 21.6 12.4 23.9 13.3 25.8L20.4 39.8L18.2 31.4Z"
          fill={`url(#${palmGradId})`}
          stroke="#C57723"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        {/* Soft 3D palm highlight */}
        <ellipse
          cx="31.5"
          cy="39.5"
          rx="10.5"
          ry="11.5"
          transform="rotate(-14 31.5 39.5)"
          fill={`url(#${sheenGradId})`}
        />

        {/* Depth shading on lower-right heel of palm */}
        <path
          d="M27 51.8C31.2 54.8 36 55.3 39.8 54.4C47.7 52.4 52.1 44.3 50.1 35.9L47.3 24.4C46.9 22.7 45.3 21.5 43.6 21.4C45.3 28.9 44.2 38.7 38.6 44.8C35.4 48.3 31.2 50.6 27 51.8Z"
          fill={`url(#${shadeGradId})`}
        />

        {/* Warm thumb crease detail */}
        <path
          d="M40.8 32.8C38.6 35.1 37.9 38.3 39.1 41.6"
          stroke="#B8661B"
          strokeOpacity="0.38"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </motion.g>
    </svg>
  );
}
