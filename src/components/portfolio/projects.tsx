import { ArrowUpRight, Github } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/components/portfolio/data";
import { Reveal, TiltCard } from "@/components/portfolio/motion-primitives";

export function Projects() {
  return (
    <section aria-labelledby="projects-title" className="section-block projects-section" id="projects">
      <div className="page-wrap">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">A few things I&apos;ve made</p>
            <h2 className="section-title" id="projects-title">
              Selected <span className="text-accent">work.</span>
            </h2>
          </div>
          <p className="section-intro">
            A small collection of problems worth solving — and the details that
            made the solutions feel just right.
          </p>
        </Reveal>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <Reveal className="project-reveal" delay={index * 0.08} key={`${project.number}-${project.title}`}>
              <TiltCard className="project-tilt">
                <Card className="project-card">
                  <a
                    aria-label={`Open ${project.title} live demo`}
                    className={`project-visual ${project.visual}`}
                    href={project.href}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <div aria-hidden="true" className="visual-orbit visual-orbit--a" />
                    <div aria-hidden="true" className="visual-orbit visual-orbit--b" />
                    <div aria-hidden="true" className="visual-window">
                      <div className="visual-window-bar"><i /><i /><i /></div>
                      <div className="visual-window-content">
                        <span className="visual-block visual-block--wide" />
                        <span className="visual-block" />
                        <span className="visual-block visual-block--short" />
                        <span className="visual-chart"><i /><i /><i /><i /><i /><i /></span>
                      </div>
                    </div>
                    <span className="project-number">{project.number}</span>
                    <span className="visual-open"><ArrowUpRight aria-hidden="true" /></span>
                  </a>

                  <CardHeader className="project-header">
                    <div className="project-meta">{project.category}</div>
                    <CardTitle className="project-title">{project.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="project-content">
                    <p className="project-description">{project.description}</p>
                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <Badge className="project-tag" key={tag} variant="outline">{tag}</Badge>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="project-footer">
                    <a className="project-action" href={project.href} rel="noreferrer" target="_blank">
                      Live demo <ArrowUpRight aria-hidden="true" size={15} />
                    </a>
                    <a
                      aria-label={`View ${project.title} source on GitHub`}
                      className="project-repo"
                      href={project.repository}
                      rel="noreferrer"
                      target="_blank"
                    >
                      <Github aria-hidden="true" size={17} /> Source
                    </a>
                  </CardFooter>
                </Card>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <div className="projects-note">
          <span className="note-star">✳</span>
          <span>Have a good one in mind? <a href="#contact">Let&apos;s make it real.</a></span>
        </div>
      </div>
    </section>
  );
}
