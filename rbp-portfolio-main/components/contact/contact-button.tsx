"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import { profile } from "@/lib/config";

const EMAIL = profile.email;
const EASE = [0.22, 1, 0.36, 1] as const;

async function copyEmailToClipboard(): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(EMAIL);
      return true;
    }
  } catch {
    // Fall through to the legacy clipboard API.
  }

  const textarea = document.createElement("textarea");
  textarea.value = EMAIL;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    return document.execCommand("copy");
  } finally {
    document.body.removeChild(textarea);
  }
}

export function ContactButton({
  tapScale = 0.96,
}: {
  tapScale?: number;
} = {}): ReactNode {
  const reducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const statusTimeout = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (statusTimeout.current !== null) {
        window.clearTimeout(statusTimeout.current);
      }
    };
  }, []);

  const handleCopy = async (): Promise<void> => {
    setCopyFailed(false);
    try {
      if (!(await copyEmailToClipboard())) {
        throw new Error("The browser did not copy the email address.");
      }
    } catch {
      setCopied(false);
      setCopyFailed(true);
      return;
    }

    setCopied(true);
    if (statusTimeout.current !== null) {
      window.clearTimeout(statusTimeout.current);
    }
    statusTimeout.current = window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="relative inline-flex max-w-full">
      <motion.button
        type="button"
        layout
        onClick={handleCopy}
        aria-label={copied ? "Email copied" : `Copy ${EMAIL}`}
        whileHover={reducedMotion ? {} : { scale: 1.02 }}
        whileTap={reducedMotion ? {} : { scale: tapScale }}
        transition={{
          layout: { duration: 0.55, ease: EASE },
          scale: { type: "spring", stiffness: 400, damping: 25 },
        }}
        style={{ borderRadius: 12 }}
        className="focus-ring bg-foreground text-background relative inline-flex min-h-12 max-w-full cursor-pointer items-center justify-center gap-2 px-4 py-2 text-sm font-medium sm:px-5 sm:text-base"
      >
        <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center">
          <AnimatePresence initial={false} mode="wait">
            {copied ? (
              <motion.span
                key="check"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="inline-flex text-green-400"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
              </motion.span>
            ) : (
              <motion.span
                key="copy"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="inline-flex"
              >
                <Copy className="h-4 w-4" aria-hidden="true" />
              </motion.span>
            )}
          </AnimatePresence>
        </span>
        <span className="text-left break-all tabular-nums">{EMAIL}</span>
      </motion.button>

      <AnimatePresence>
        {copied || copyFailed ? (
          <motion.span
            key={copied ? "copied" : "copy-failed"}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            className={`absolute right-0 bottom-full mb-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap shadow-md ${
              copied ? "bg-green-600 text-white" : "bg-red-700 text-white"
            }`}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Copied!
              </>
            ) : (
              "Couldn’t copy. Select the email address to copy it."
            )}
          </motion.span>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
