"use client";

import Link from "next/link";
import { useEffect, type ReactNode } from "react";

export default function AboutPage(): ReactNode {
  useEffect(() => {
    window.location.replace("/#about");
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <p className="text-sm text-foreground/65">
        Redirecting to{" "}
        <Link href="/#about" className="underline">
          About
        </Link>
        …
      </p>
    </main>
  );
}
