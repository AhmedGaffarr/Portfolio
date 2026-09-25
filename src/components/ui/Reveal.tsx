"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Delay in ms — stagger siblings by 80–120ms. */
  delay?: number;
  as?: ElementType;
  className?: string;
  /** Animate on page load instead of on scroll — for above-the-fold content (hero). */
  onLoad?: boolean;
};

/**
 * Fades + rises content when it scrolls into view (once).
 * Any <LineMotif animated /> inside draws itself at the same time.
 */
export function Reveal({ children, delay = 0, as: Tag = "div", className, onLoad = false }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (onLoad) {
      // two frames so the initial hidden state paints first and the transition runs
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => (el.dataset.reveal = "in"));
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.reveal = "in";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [onLoad]);

  return (
    <Tag
      ref={ref}
      data-reveal=""
      className={className}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
