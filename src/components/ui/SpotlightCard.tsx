"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = { children: ReactNode; className?: string };

/** Card with a soft light that follows the cursor and a gentle lift on hover. */
export function SpotlightCard({ children, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className={cn(
        "group/card relative isolate overflow-hidden rounded-2xl border border-line",
        "bg-[linear-gradient(150deg,var(--color-ink-3),var(--color-ink-2)_55%)]",
        "shadow-[0_24px_60px_-30px_var(--c-shadow)] transition-[translate,border-color,box-shadow] duration-500 ease-(--ease-precise)",
        "hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_32px_70px_-28px_var(--c-shadow)]",
        className,
      )}
    >
      {/* resting glow in the corner */}
      <span
        aria-hidden
        className="pointer-events-none absolute -top-24 -end-24 -z-10 size-64 rounded-full bg-signal/15 blur-3xl"
      />
      {/* cursor spotlight */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
        style={{
          background:
            "radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), color-mix(in oklab, var(--color-signal) 14%, transparent), transparent 70%)",
        }}
      />
      {children}
    </div>
  );
}
