"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import {
  BLUEPRINT_EASE,
  BLUEPRINT_VIEWPORT,
  BlueprintCardFrame,
} from "@/components/ui/blueprint-reveal";

export function AboutBio(): ReactNode {
  const reducedMotion = useReducedMotion();

  const itemProps = (index: number) => ({
    initial: reducedMotion ? false : { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: BLUEPRINT_VIEWPORT,
    transition: {
      duration: 0.5,
      delay: reducedMotion ? 0 : index * 0.04,
      ease: BLUEPRINT_EASE,
    },
  });

  return (
    <section className="mx-auto w-full max-w-[1080px] px-4 pt-4 pb-6 sm:px-6 sm:pt-6 sm:pb-8 lg:px-8">
      <BlueprintCardFrame radius={32}>
        <div className="rounded-4xl border border-[rgba(10,10,10,0.08)] bg-surface p-6 shadow-[0_4px_20px_-6px_rgba(10,10,10,0.06)] sm:p-8 lg:p-10 dark:border-foreground/5 dark:bg-foreground/3 dark:shadow-none">
          <motion.h2
            {...itemProps(0)}
            className="font-serif text-[1.75rem] font-medium tracking-tight text-foreground will-change-transform sm:text-[2.125rem] lg:text-[2.5rem]"
          >
            Hello! I&rsquo;m{" "}
            <span className="border-b border-foreground/35 pb-0.5">
              Rithesh Kumar
            </span>
            .
          </motion.h2>
          <div className="mt-4 space-y-4 text-[16px] leading-[1.65] tracking-tight text-muted-foreground sm:mt-6 sm:space-y-5 sm:text-[17px] lg:max-w-[72ch]">
            <motion.p {...itemProps(1)} className="will-change-transform">
              A{" "}
              <strong className="font-semibold text-foreground">
                Full Stack Developer &amp; DevOps Engineer
              </strong>{" "}
              pursuing a B.E. in Computer Science and Engineering at{" "}
              <strong className="font-semibold text-foreground">
                Madras Engineering College
              </strong>
              . I build scalable, end-to-end web applications combining clean
              frontend interfaces with reliable backend APIs.
            </motion.p>
            <motion.p {...itemProps(2)} className="will-change-transform">
              On the frontend, I design intuitive, user-focused interfaces in{" "}
              <strong className="font-semibold text-foreground">Figma</strong>{" "}
              and build responsive experiences using{" "}
              <strong className="font-semibold text-foreground">
                HTML, CSS, JavaScript, React, and Angular
              </strong>
              , paired with{" "}
              <strong className="font-semibold text-foreground">
                Node.js, Express.js, MongoDB, and SQL
              </strong>{" "}
              on the backend.
            </motion.p>
            <motion.p {...itemProps(3)} className="will-change-transform">
              I also containerize, deploy, and maintain applications using{" "}
              <strong className="font-semibold text-foreground">
                AWS, Azure, Docker, Kubernetes, Jenkins, and Toggl
              </strong>{" "}
              workflows—and I&rsquo;m open to{" "}
              <strong className="font-semibold text-foreground">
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
