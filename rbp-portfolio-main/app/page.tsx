import { AboutBio } from "@/components/about/about-bio";
import { Education } from "@/components/about/education";
import { Experience } from "@/components/about/experience";
import { PolaroidStrip } from "@/components/about/polaroid-strip";
import { Skills } from "@/components/about/skills";
import { Stack } from "@/components/about/stack";
import { ContactCard } from "@/components/contact/contact-card";
import { Hero } from "@/components/hero/hero";
import { Projects } from "@/components/projects/projects";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata, siteConfig } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  ...createMetadata({
    title: "Rithesh's Portfolio",
    description: `Welcome to ${siteConfig.name}. ${siteConfig.description}`,
    path: "/",
  }),
  title: {
    absolute: "Rithesh's Portfolio",
  },
};

export default function HomePage(): ReactNode {
  return (
    <main
      id="main-content"
      className="flex flex-1 flex-col gap-16 pt-[5.5rem] sm:gap-24 sm:pt-[6.5rem] lg:gap-28"
    >
      <Hero />
      <Projects withHeadline />

      <div id="about" className="flex scroll-mt-28 flex-col">
        <section className="collector-showcase">
          <PolaroidStrip />
        </section>

        <AboutBio />

        <section className="mx-auto w-full max-w-[1080px] scroll-mt-28 px-4 pb-8 sm:px-6 sm:pb-12 lg:px-8">
          <FadeIn delay={0.1}>
            <div className="flex flex-col gap-8 sm:gap-10">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-[1.25fr_1fr] md:items-start md:gap-6 lg:grid-cols-[1.35fr_1fr] lg:gap-8">
                <Experience />
                <Education />
              </div>
              <Skills />
              <Stack />
            </div>
          </FadeIn>
        </section>
      </div>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
