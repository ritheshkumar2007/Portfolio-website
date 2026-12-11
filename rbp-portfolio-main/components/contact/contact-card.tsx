"use client";

import { Github, Instagram, Mail } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { ContactCardCtas } from "./contact-card-ctas";
import {
  BLUEPRINT_EASE,
  BLUEPRINT_SPRING,
  BLUEPRINT_VIEWPORT,
  BlueprintCardFrame,
} from "@/components/ui/blueprint-reveal";
import { Magnetic } from "@/components/ui/magnetic";
import { profile } from "@/lib/config";
import { ShaderFlow } from "../shaders/shader-flow";

const CARD_FADE_MASK =
  "radial-gradient(ellipse 90% 110% at 50% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 40%, rgba(0,0,0,0.7) 70%, rgba(0,0,0,0.4) 90%, rgba(0,0,0,0.15) 100%)";

export function ContactCard(): ReactNode {
  const reducedMotion = useReducedMotion();

  return (
    <section id="contact" className="mx-auto my-2 w-full max-w-[1080px] scroll-mt-20 px-4 sm:my-4 sm:px-6 lg:px-8">
      <BlueprintCardFrame radius={32}>
        <div className="relative w-full overflow-hidden rounded-4xl border border-[rgba(10,10,10,0.08)] bg-surface p-1.5 shadow-[0_12px_32px_-12px_rgba(10,10,10,0.1)] dark:border-foreground/8 dark:bg-background dark:shadow-sm">
          <div className="relative w-full overflow-hidden rounded-[1.6rem]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25 dark:opacity-25"
              style={{
                WebkitMaskImage: CARD_FADE_MASK,
                maskImage: CARD_FADE_MASK,
              }}
            >
              <ShaderFlow scale={3} brightness={3} />
            </div>

            <div className="relative grid gap-8 p-6 sm:gap-10 sm:p-7 md:grid-cols-[1.2fr_1fr] md:items-stretch md:gap-6 md:p-6">
              <div className="flex flex-col gap-5">
                <motion.h2
                  initial={reducedMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={BLUEPRINT_VIEWPORT}
                  transition={{ duration: 0.5, ease: BLUEPRINT_EASE }}
                  className="font-serif text-[2.25rem] font-medium leading-[1.05] tracking-tight text-foreground will-change-transform sm:text-[2.75rem] lg:text-[3.25rem]"
                >
                  Let&rsquo;s connect
                </motion.h2>
                <motion.p
                  initial={reducedMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={BLUEPRINT_VIEWPORT}
                  transition={{
                    duration: 0.5,
                    delay: reducedMotion ? 0 : 0.04,
                    ease: BLUEPRINT_EASE,
                  }}
                  className="mb-6 max-w-[29ch] text-[18px] leading-[1.4] tracking-tight text-muted-foreground will-change-transform sm:text-[22px]"
                >
                  Open to freelance projects, internships, and collaborative
                  opportunities in Chennai and remotely.
                </motion.p>
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={BLUEPRINT_VIEWPORT}
                  transition={{
                    duration: 0.45,
                    delay: reducedMotion ? 0 : 0.08,
                    ease: BLUEPRINT_EASE,
                  }}
                  className="will-change-transform"
                >
                  <ContactCardCtas />
                </motion.div>
              </div>

              <motion.div
                initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={BLUEPRINT_VIEWPORT}
                transition={{ ...BLUEPRINT_SPRING, delay: reducedMotion ? 0 : 0.06 }}
                className="flex flex-col items-center justify-center gap-6 rounded-[1.1rem] border border-[rgba(10,10,10,0.08)] bg-surface-subtle p-5 will-change-transform sm:p-8 dark:border-foreground/8 dark:bg-background"
              >
                <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                  {[
                    {
                      href: `mailto:${profile.email}`,
                      label: "Email",
                      lucideIcon: Mail,
                    },
                    {
                      href: profile.socials.github,
                      label: "GitHub",
                      lucideIcon: Github,
                    },
                    {
                      href: profile.socials.linkedin,
                      label: "LinkedIn",
                      imageSrc: "/linkedin.svg",
                    },
                    {
                      href: profile.socials.whatsapp,
                      label: "WhatsApp",
                      lucideIcon: WhatsAppIcon,
                    },
                    {
                      href: profile.socials.instagram,
                      label: "Instagram",
                      lucideIcon: Instagram,
                    },
                  ].map((item, idx) => (
                    <motion.div
                      key={item.label}
                      initial={reducedMotion ? false : { opacity: 0, y: 22 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={BLUEPRINT_VIEWPORT}
                      transition={{
                        duration: 0.4,
                        delay: reducedMotion ? 0 : 0.1 + idx * 0.04,
                        ease: BLUEPRINT_EASE,
                      }}
                      className="will-change-transform"
                    >
                      <Magnetic strength={0.22} maxOffset={6}>
                        <SocialIcon
                          href={item.href}
                          label={item.label}
                          {...(item.lucideIcon
                            ? { lucideIcon: item.lucideIcon }
                            : {})}
                          {...(item.imageSrc
                            ? { imageSrc: item.imageSrc }
                            : {})}
                        />
                      </Magnetic>
                    </motion.div>
                  ))}
                </div>
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={BLUEPRINT_VIEWPORT}
                  transition={{
                    duration: 0.45,
                    delay: reducedMotion ? 0 : 0.24,
                    ease: BLUEPRINT_EASE,
                  }}
                  className="flex flex-col items-center gap-1 text-center will-change-transform"
                >
                  <p className="text-[13px] tracking-tight text-foreground/80">
                    2026 &copy; {profile.name}
                  </p>
                  <p className="text-[12px] tracking-tight text-muted-foreground">
                    All Rights Reserved.
                  </p>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </BlueprintCardFrame>
    </section>
  );
}

function SocialIcon({
  href,
  label,
  lucideIcon: LucideIcon,
  imageSrc,
}: {
  href: string;
  label: string;
  lucideIcon?: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  imageSrc?: string;
}): ReactNode {
  const reducedMotion = useReducedMotion();
  const isExternal = href.startsWith("http");
  const props = isExternal
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
  return (
    <motion.div
      whileHover={reducedMotion ? {} : { scale: 1.02, y: -2 }}
      whileTap={reducedMotion ? {} : { scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 24 }}
      className="inline-flex will-change-transform"
    >
      <Link
        href={href}
        aria-label={label}
        className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#0A0A0A] bg-surface text-[#0A0A0A] shadow-[0_1px_3px_rgba(10,10,10,0.06)] transition-colors hover:bg-[#0A0A0A]/5 dark:border-foreground/15 dark:bg-background dark:text-foreground/80 dark:shadow-none dark:hover:border-foreground/35 dark:hover:text-foreground"
        {...props}
      >
        {LucideIcon ? (
          <LucideIcon className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
        ) : imageSrc ? (
          <Image
            src={imageSrc}
            alt=""
            width={14}
            height={14}
            aria-hidden="true"
            className="max-h-[14px] max-w-[14px] object-contain dark:invert"
          />
        ) : null}
      </Link>
    </motion.div>
  );
}

function WhatsAppIcon({
  className,
}: {
  className?: string;
  strokeWidth?: number;
}): ReactNode {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}
