import Image from "next/image";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { emailAddress } from "@/components/portfolio/data";
import { Magnetic, Reveal } from "@/components/portfolio/motion-primitives";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero-section" id="top">
      <div className="hero-layout page-wrap">
        <div className="hero-copy">
          <Reveal>
            <Badge className="availability-badge" variant="outline">
              <span aria-hidden="true" className="availability-dot" />
              Available for work
            </Badge>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="hero-eyebrow">Independent designer &amp; engineer</p>
            <h1 className="hero-title" id="hero-title">
              I make digital
              <br />
              feel <span className="text-accent">human.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="hero-description">
              Hey, I&apos;m <strong>[Your Name]</strong> — I turn complex ideas into
              thoughtful products, purposeful interfaces, and experiences people
              love to use.
            </p>
          </Reveal>

          <Reveal className="hero-actions" delay={0.24}>
            <Magnetic strength={0.12}>
              <Button className="button-primary" nativeButton={false} render={<a href="#projects" />}>
                View projects <ArrowUpRight aria-hidden="true" />
              </Button>
            </Magnetic>
            <Magnetic strength={0.12}>
              <Button className="button-secondary" nativeButton={false} render={<a href="#contact" />}>
                Get in touch <ArrowDown aria-hidden="true" />
              </Button>
            </Magnetic>
          </Reveal>

          <Reveal delay={0.32}>
            <div aria-label="Social links" className="hero-socials">
              <span className="social-label">Find me on</span>
              <Magnetic strength={0.2}>
                <a
                  aria-label="GitHub profile"
                  className="social-link"
                  href="https://github.com/your-name"
                  rel="noreferrer"
                  target="_blank"
                >
                  <Github aria-hidden="true" />
                </a>
              </Magnetic>
              <Magnetic strength={0.2}>
                <a
                  aria-label="LinkedIn profile"
                  className="social-link"
                  href="https://www.linkedin.com/in/your-name"
                  rel="noreferrer"
                  target="_blank"
                >
                  <Linkedin aria-hidden="true" />
                </a>
              </Magnetic>
              <Magnetic strength={0.2}>
                <a aria-label="Send an email" className="social-link" href={`mailto:${emailAddress}`}>
                  <Mail aria-hidden="true" />
                </a>
              </Magnetic>
            </div>
          </Reveal>
        </div>

        <Reveal className="hero-art-wrap" delay={0.14}>
          <div aria-label="Portrait of [Your Name]" className="hero-art">
            <div aria-hidden="true" className="hero-art-grid" />
            <div aria-hidden="true" className="hero-art-orbit hero-art-orbit--one" />
            <div aria-hidden="true" className="hero-art-orbit hero-art-orbit--two" />
            <div className="portrait-frame">
              <Image
                alt="Portrait of [Your Name]"
                className="hero-portrait"
                fill
                priority
                sizes="(max-width: 760px) 80vw, 42vw"
                src="/images/profile.png"
              />
            </div>
            <div className="hero-sticker">
              <span className="sticker-star">✳</span>
              <span>Making good<br />things happen</span>
            </div>
            <div className="hero-art-caption">
              <span className="caption-line" />
              <span>Curiosity, craft &amp; a little courage</span>
            </div>
          </div>
        </Reveal>
      </div>

      <div aria-hidden="true" className="hero-bottom-line page-wrap">
        <span>Scroll to explore</span>
        <span className="scroll-line" />
        <span>01 — 05</span>
      </div>
    </section>
  );
}
