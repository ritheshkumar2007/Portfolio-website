import { ArrowUpRight, Compass, Layers3, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { skillGroups } from "@/components/portfolio/data";
import {
  HoverLift,
  Reveal,
  TiltCard,
} from "@/components/portfolio/motion-primitives";

export function About() {
  return (
    <section aria-labelledby="about-title" className="section-block about-section" id="about">
      <div className="page-wrap">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">A little about me</p>
            <h2 className="section-title" id="about-title">
              The person behind
              <br />
              <span className="text-muted">the pixels.</span>
            </h2>
          </div>
          <p className="section-intro">
            Equal parts systems thinker and detail-obsessed maker. I bring
            strategy, design, and engineering together to make the complicated
            feel simple.
          </p>
        </Reveal>

        <div className="about-bento">
          <Reveal className="bento-about">
            <Card className="bento-card bento-card--about">
              <CardHeader>
                <div className="bento-icon">
                  <Compass aria-hidden="true" />
                </div>
                <p className="eyebrow">01 / The short version</p>
                <CardTitle className="bento-title">
                  Curious by nature.
                  <br />
                  Intentional by design.
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="body-copy">
                  I&apos;m a multidisciplinary creative who loves the space
                  between how something works and how it makes you feel. I partner
                  with ambitious teams to take good ideas all the way to great
                  products.
                </p>
                <a className="text-link" href="#experience">
                  A bit more about my path <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              </CardContent>
              <span aria-hidden="true" className="bento-watermark">01</span>
            </Card>
          </Reveal>

          <Reveal className="bento-philosophy" delay={0.08}>
            <Card className="bento-card bento-card--quote">
              <div aria-hidden="true" className="quote-mark">“</div>
              <p className="quote-copy">
                Good design is how it works.
                <span> Great design is how it feels.</span>
              </p>
              <div className="quote-attribution">
                <span className="quote-avatar">YN</span>
                <div>
                  <strong>[Your Name]</strong>
                  <small>Design-minded engineer</small>
                </div>
              </div>
            </Card>
          </Reveal>

          <Reveal className="bento-stat" delay={0.12}>
            <Card className="bento-card bento-card--stat">
              <div className="stat-topline"><Sparkles aria-hidden="true" size={18} /> The sweet spot</div>
              <p className="stat-value">01<span>→</span>∞</p>
              <p className="stat-caption">From first sketch to what&apos;s next.</p>
            </Card>
          </Reveal>

          <Reveal className="bento-stack" delay={0.16}>
            <TiltCard className="skill-card-tilt">
              <Card className="bento-card bento-card--stack">
                <CardHeader>
                  <div className="stack-heading">
                    <div>
                      <p className="eyebrow">02 / My toolkit</p>
                      <CardTitle className="stack-title">Tools I reach for</CardTitle>
                    </div>
                    <div className="bento-icon bento-icon--small">
                      <Layers3 aria-hidden="true" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="skill-groups">
                  {skillGroups.map((group, index) => (
                    <div className="skill-group" key={group.title}>
                      {index > 0 && <Separator className="skill-separator" />}
                      <p className="skill-group-title">{group.title}</p>
                      <div className="skill-badges">
                        {group.skills.map((skill) => (
                          <HoverLift key={skill}>
                            <Badge className="skill-badge" variant="outline">{skill}</Badge>
                          </HoverLift>
                        ))}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
