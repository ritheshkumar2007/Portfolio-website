"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { emailAddress } from "@/components/portfolio/data";
import { Magnetic, Reveal } from "@/components/portfolio/motion-primitives";

export function Contact() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }

    window.setTimeout(() => setCopyState("idle"), 2200);
  }

  return (
    <section aria-labelledby="contact-title" className="section-block contact-section" id="contact">
      <div className="page-wrap">
        <Reveal>
          <div className="contact-card">
            <div aria-hidden="true" className="contact-glow" />
            <div className="contact-copy">
              <p className="eyebrow">Have something good in mind?</p>
              <h2 className="contact-title" id="contact-title">
                Let&apos;s make
                <br />
                <span className="text-accent">it happen.</span>
              </h2>
              <p className="contact-description">
                Big idea, tiny detail, or just a hello — my inbox is open.
                Tell me what you&apos;re working on.
              </p>
              <div className="contact-actions">
                <Magnetic strength={0.12}>
                  <Button className="button-primary" onClick={copyEmail}>
                    <AnimatePresence mode="wait" initial={false}>
                      {copyState === "copied" ? (
                        <motion.span
                          className="button-icon-state"
                          key="copied"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                        >
                          <Check aria-hidden="true" /> Email copied
                        </motion.span>
                      ) : copyState === "error" ? (
                        <motion.span
                          className="button-icon-state"
                          key="error"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                        >
                          <Mail aria-hidden="true" /> Copy unavailable
                        </motion.span>
                      ) : (
                        <motion.span
                          className="button-icon-state"
                          key="copy"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                        >
                          <Copy aria-hidden="true" /> Copy email
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </Button>
                </Magnetic>
                <a className="contact-email" href={`mailto:${emailAddress}`}>
                  <Mail aria-hidden="true" size={16} />
                  {emailAddress}
                </a>
              </div>
            </div>
            <div aria-hidden="true" className="contact-side">
              <div className="contact-orbit contact-orbit--one" />
              <div className="contact-orbit contact-orbit--two" />
              <div className="contact-side-icon"><ArrowUpRight /></div>
              <span>Good things start<br />with a conversation.</span>
            </div>
          </div>
        </Reveal>

        <div className="contact-bottom">
          <span>Prefer a quick hello?</span>
          <a href="mailto:hello@example.com">
            Send a note <ArrowUpRight aria-hidden="true" size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
