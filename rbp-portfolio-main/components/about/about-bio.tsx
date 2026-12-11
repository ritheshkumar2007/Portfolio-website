"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import {
  BLUEPRINT_EASE,
  BLUEPRINT_REVEAL_ACTIVE,
  BLUEPRINT_REVEAL_INITIAL,
  BLUEPRINT_VIEWPORT,
  BlueprintCardFrame,
} from "@/components/ui/blueprint-reveal";

export function AboutBio(): ReactNode {
  const reducedMotion = useReducedMotion();

  const itemProps = (index: number) => ({
    initial: reducedMotion ? BLUEPRINT_REVEAL_ACTIVE : BLUEPRINT_REVEAL_INITIAL,
    whileInView: BLUEPRINT_REVEAL_ACTIVE,
    viewport: BLUEPRINT_VIEWPORT,
    transition: {
      duration: reducedMotion ? 0 : 0.5,
      delay: reducedMotion ? 0 : index * 0.04,
      ease: BLUEPRINT_EASE,
    },
  });

  return (
    <section className="mx-auto w-full max-w-[1320px] px-4 pt-8 pb-10 sm:px-6 sm:pt-10 sm:pb-12 lg:px-12 lg:pt-12 lg:pb-16">
      <BlueprintCardFrame radius={32}>
        <div className="bg-surface dark:border-foreground/5 dark:bg-foreground/3 rounded-4xl border border-[rgba(10,10,10,0.08)] p-6 shadow-[0_4px_20px_-6px_rgba(10,10,10,0.06)] sm:p-10 lg:p-12 dark:shadow-none">
          <motion.h2
            {...itemProps(0)}
            className="text-foreground font-serif text-[2rem] font-medium tracking-tight will-change-transform sm:text-[2.5rem] lg:text-[3rem]"
          >
            Hello! I&rsquo;m{" "}
            <span className="border-foreground/35 border-b pb-0.5">
              Rithesh Kumar
            </span>
            .
          </motion.h2>
          <div className="text-muted-foreground mt-5 space-y-5 text-[17px] leading-[1.7] tracking-tight sm:mt-7 sm:space-y-6 sm:text-[19px] lg:max-w-[76ch]">
            <motion.p {...itemProps(1)} className="will-change-transform">
              A{" "}
              <strong className="text-foreground font-semibold">
                Full Stack Developer &amp; DevOps Engineer
              </strong>{" "}
              pursuing a B.E. in Computer Science and Engineering at{" "}
              <strong className="text-foreground font-semibold">
                Madras Engineering College
              </strong>
              . I build scalable, end-to-end web applications combining clean
              frontend interfaces with reliable backend APIs.
            </motion.p>
            <motion.p {...itemProps(2)} className="will-change-transform">
              On the frontend, I design intuitive, user-focused interfaces in{" "}
              <strong className="text-foreground font-semibold">Figma</strong>{" "}
              and build responsive experiences using{" "}
              <strong className="text-foreground font-semibold">
                HTML, CSS, JavaScript, React, and Angular
              </strong>
              , paired with{" "}
              <strong className="text-foreground font-semibold">
                Node.js, Express.js, MongoDB, and SQL
              </strong>{" "}
              on the backend.
            </motion.p>
            <motion.p {...itemProps(3)} className="will-change-transform">
              I also containerize, deploy, and maintain applications using{" "}
              <strong className="text-foreground font-semibold">
                AWS, Azure, Docker, Kubernetes, Jenkins, and Toggl
              </strong>{" "}
              workflows—and I&rsquo;m open to{" "}
              <strong className="text-foreground font-semibold">
                freelance projects, internships, and collaborative opportunities
              </strong>{" "}
              in Chennai and remotely.
            </motion.p>
          </div>
        </div>
      </BlueprintCardFrame>
    </section>
  );
}
