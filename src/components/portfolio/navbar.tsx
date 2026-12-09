"use client";

import { useState } from "react";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navigation } from "@/components/portfolio/data";
import { Magnetic } from "@/components/portfolio/motion-primitives";

export function Navbar() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    setTheme(nextTheme);
  }

  return (
    <header className="navbar-wrap">
      <nav aria-label="Main navigation" className="navbar">
        <a aria-label="Back to top" className="navbar-brand" href="#top">
          <span className="brand-monogram">YN</span>
          <span className="brand-label">Portfolio<span className="brand-dot">.</span></span>
        </a>

        <div className="navbar-links">
          {navigation.map((item) => (
            <Magnetic key={item.href} strength={0.1}>
              <a className="navbar-link" href={item.href}>
                {item.label}
              </a>
            </Magnetic>
          ))}
        </div>

        <div className="navbar-actions">
          <Magnetic strength={0.12}>
            <Button
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="theme-toggle"
              onClick={toggleTheme}
              size="icon"
              variant="ghost"
            >
              {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
            </Button>
          </Magnetic>
          <Magnetic strength={0.12}>
            <a className="nav-cta" href="#contact">
              Let&apos;s talk <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          </Magnetic>
        </div>
      </nav>
    </header>
  );
}
