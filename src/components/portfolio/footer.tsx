import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { navigation } from "@/components/portfolio/data";
import { Magnetic } from "@/components/portfolio/motion-primitives";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-wrap footer-content">
        <a className="footer-brand" href="#top">YN<span>.</span></a>
        <p>Designed with intent. Built with care.</p>
        <nav aria-label="Footer navigation" className="footer-links">
          {navigation.map((item) => (
            <Magnetic key={item.href} strength={0.1}>
              <a href={item.href}>{item.label}</a>
            </Magnetic>
          ))}
        </nav>
        <div className="footer-socials">
          <Magnetic strength={0.2}>
            <a aria-label="GitHub profile" href="https://github.com/your-name" rel="noreferrer" target="_blank">
              <Github aria-hidden="true" size={16} />
            </a>
          </Magnetic>
          <Magnetic strength={0.2}>
            <a aria-label="LinkedIn profile" href="https://www.linkedin.com/in/your-name" rel="noreferrer" target="_blank">
              <Linkedin aria-hidden="true" size={16} />
            </a>
          </Magnetic>
          <Magnetic strength={0.2}>
            <a aria-label="Back to top" href="#top">
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </Magnetic>
        </div>
      </div>
      <div className="page-wrap footer-legal">
        <span>© {new Date().getFullYear()} [Your Name]</span>
        <span>Built for the curious.</span>
      </div>
    </footer>
  );
}
