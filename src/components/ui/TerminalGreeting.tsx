"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

type Props = {
  text: string;
  /** Start delay in ms. */
  delay?: number;
  /** Ms per character. */
  speed?: number;
  className?: string;
};

/**
 * `> Hello, I'm▍` — types itself out once, caret keeps blinking.
 * The full text is always in the DOM for screen readers and to reserve space
 * (no layout shift); the animated copy sits on top of an invisible one.
 */
export function TerminalGreeting({ text, delay = 200, speed = 55, className }: Props) {
  const chars = Array.from(text);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      i = reduce ? chars.length : i + 1;
      setCount(i);
      if (i < chars.length) timer = setTimeout(tick, speed);
    };
    timer = setTimeout(tick, reduce ? 0 : delay);
    return () => clearTimeout(timer);
  }, [chars.length, delay, speed]);

  return (
    <p className={cn("flex items-center gap-3 font-mono text-sm text-mist md:text-base", className)}>
      <span aria-hidden className="text-signal select-none">
        &gt;
      </span>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="relative inline-grid">
        {/* invisible full copy reserves the width */}
        <span className="invisible col-start-1 row-start-1 whitespace-pre">{text}</span>
        <span className="col-start-1 row-start-1 whitespace-pre text-bone">
          {chars.slice(0, count).join("")}
          <span className="caret ms-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.15em] bg-signal" />
        </span>
      </span>
    </p>
  );
}
