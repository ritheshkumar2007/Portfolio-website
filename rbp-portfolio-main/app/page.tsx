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

export const metadata: Metadata = createMetadata({
  title: "Portfolio",
  description: `Welcome to ${siteConfig.name}. ${siteConfig.description}`,
  path: "/",
});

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

        <section className="mx-auto w-full max-w-[1080px] px-4 pt-12 pb-10 sm:px-6 sm:pt-20 sm:pb-12 lg:px-8">
          <FadeIn delay={0.5}>
            <div className="rounded-4xl border border-foreground/5 bg-foreground/1.5 p-6 sm:p-10 lg:p-12 dark:bg-foreground/3">
              <h2 className="font-serif text-[1.75rem] font-medium tracking-tight text-foreground sm:text-[2.125rem] lg:text-[2.5rem]">
                Hello! I&rsquo;m{" "}
                <span className="border-b border-foreground/30 pb-0.5">
                  Rithesh Kumar
                </span>
                .
              </h2>
              <div className="mt-6 space-y-5 text-[16px] leading-[1.7] tracking-tight text-foreground/75 sm:mt-8 sm:space-y-6 sm:text-[18px] lg:max-w-[72ch]">
                <p>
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
                </p>
                <p>
                  On the frontend, I design intuitive, user-focused interfaces
                  in <strong className="font-semibold text-foreground">Figma</strong>{" "}
                  and build responsive experiences using{" "}
                  <strong className="font-semibold text-foreground">
                    HTML, CSS, JavaScript, React, and Angular
                  </strong>
                  , paired with{" "}
                  <strong className="font-semibold text-foreground">
                    Node.js, Express.js, MongoDB, and SQL
                  </strong>{" "}
                  on the backend.
                </p>
                <p>
                  I also containerize, deploy, and maintain applications using{" "}
                  <strong className="font-semibold text-foreground">
                    AWS, Azure, Docker, Kubernetes, Jenkins, and Toggl
                  </strong>{" "}
                  workflows—and I&rsquo;m open to{" "}
                  <strong className="font-semibold text-foreground">
                    freelance projects, internships, and collaborative
                    opportunities
                  </strong>{" "}
                  in Chennai and remotely.
                </p>
              </div>
            </div>
          </FadeIn>
        </section>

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
