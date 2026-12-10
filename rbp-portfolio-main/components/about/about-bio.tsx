"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function AboutBio(): ReactNode {
  const reducedMotion = useReducedMotion();

  const itemProps = (index: number) => ({
    initial: reducedMotion ? false : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: {
      duration: 0.6,
      delay: reducedMotion ? 0 : index * 0.08,
      ease: EASE,
    },
  });

  return (
    <section className="mx-auto w-full max-w-[1080px] px-4 pt-12 pb-10 sm:px-6 sm:pt-20 sm:pb-12 lg:px-8">
      <div className="rounded-4xl border border-[rgba(10,10,10,0.08)] bg-surface p-6 shadow-[0_4px_20px_-6px_rgba(10,10,10,0.06)] sm:p-10 lg:p-12 dark:border-foreground/5 dark:bg-foreground/3 dark:shadow-none">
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
        <div className="mt-6 space-y-5 text-[16px] leading-[1.7] tracking-tight text-muted-foreground sm:mt-8 sm:space-y-6 sm:text-[18px] lg:max-w-[72ch]">
          <motion.p {...itemProps(1)} className="will-change-transform">
            A{" "}
            <strong className="font-semibold text-foreground">
              Full Stack Developer and UI Designer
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
            <strong className="font-semibold text-foreground">Figma</strong> and
            build responsive experiences using{" "}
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
    </section>
  );
}
