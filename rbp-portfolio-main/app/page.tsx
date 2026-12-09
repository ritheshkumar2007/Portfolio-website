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
    <main id="main-content" className="flex flex-1 flex-col gap-20 sm:gap-28">
      <Hero />
      <Projects withHeadline />

      <div id="about" className="flex scroll-mt-28 flex-col">
        <section className="collector-showcase">
          <PolaroidStrip />
        </section>

        <section className="mx-auto w-full max-w-[1040px] px-6 pt-16 pb-10 sm:px-8 sm:pt-24 sm:pb-12">
          <FadeIn delay={0.5}>
            <div className="rounded-4xl border border-foreground/5 bg-foreground/1.5 p-8 sm:p-12 dark:bg-foreground/3">
              <h2 className="font-serif text-[1.75rem] font-medium tracking-tight text-foreground sm:text-[2.25rem] lg:text-[2.5rem]">
                Hello! I&rsquo;m{" "}
                <span className="border-b border-foreground/30 pb-0.5">
                  Rithesh Kumar
                </span>
                .
              </h2>
              <div className="mt-8 max-w-[75ch] space-y-6 text-[17px] leading-[1.7] tracking-tight text-foreground/75 sm:text-[18px]">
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

        <section className="mx-auto w-full max-w-[1040px] scroll-mt-28 px-6 pb-8 sm:px-8 sm:pb-12">
          <FadeIn delay={0.1}>
            <div className="flex flex-col gap-10">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-[1.3fr_1fr] md:items-start">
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
