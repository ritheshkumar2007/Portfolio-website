"use client";

import { useEffect, type ReactNode } from "react";

export default function ProjectsPage(): ReactNode {
  useEffect(() => {
    window.location.replace("/#projects");
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <p className="text-sm text-foreground/65">
        Redirecting to{" "}
        <a href="/#projects" className="underline">
          Projects
        </a>
        …
      </p>
    </main>
  );
}
