import { AboutBio } from "@/components/about/about-bio";
import { Education } from "@/components/about/education";
import { Experience } from "@/components/about/experience";
import { PolaroidStrip } from "@/components/about/polaroid-strip";
import { Skills } from "@/components/about/skills";
import { Stack } from "@/components/about/stack";
import { ContactCard } from "@/components/contact/contact-card";
import { Hero } from "@/components/hero/hero";
import { SectionTag } from "@/components/layout/section-heading";
import { Projects } from "@/components/projects/projects";
import { FiveThings } from "@/components/services/five-things";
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
      className="flex flex-1 flex-col gap-14 pt-8 sm:gap-20 sm:pt-10 lg:gap-24"
    >
      <Hero />
      <Projects withHeadline />
      <FiveThings />

      <div id="about" className="flex scroll-mt-20 flex-col">
        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-12">
          <SectionTag label="About" className="mb-1 sm:mb-2" />
        </div>
        <section className="collector-showcase">
          <PolaroidStrip />
        </section>

        <AboutBio />

        <section className="mx-auto w-full max-w-[1320px] scroll-mt-28 px-4 pb-6 sm:px-6 sm:pb-8 lg:px-12">
          <div className="flex flex-col gap-6 sm:gap-8">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-[1.25fr_1fr] md:items-start md:gap-6 lg:grid-cols-[1.35fr_1fr] lg:gap-8">
              <Experience />
              <Education />
            </div>
            <div id="skills" className="scroll-mt-24">
              <Skills />
            </div>
            <Stack />
          </div>
        </section>
      </div>

      <ContactCard />
      <div className="h-6 sm:h-8" />
    </main>
  );
}
