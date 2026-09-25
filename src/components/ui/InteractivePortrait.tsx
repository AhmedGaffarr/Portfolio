"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, type PointerEvent } from "react";
import { cn } from "@/lib/cn";

type Props = {
  src: StaticImageData;
  alt: string;
  /** 2–3 key skills shown as floating chips around the frame. */
  skills: readonly string[];
  className?: string;
};

// Where each chip sits around the frame (logical start/end so it mirrors in Arabic).
const chipSlots = [
  "top-[10%] -start-6 sm:-start-10 lg:-start-16",
  "top-[62%] -end-5 sm:-end-8 lg:-end-10",
  "bottom-[9%] -start-4 sm:-start-8 lg:-start-12",
];

/**
 * Portrait with controlled interaction:
 * - 3D tilt + light sheen that follow the cursor (mouse only; off for reduced motion)
 * - viewfinder corners that tighten on hover
 * - a blue scan line that sweeps once on load and again on hover
 * - skill chips floating, drifting toward the cursor at different depths
 */
export function InteractivePortrait({ src, alt, skills, className }: Props) {
  const cardRef = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  // Start the one-time scan when the photo is actually on screen (it's below the fold on phones).
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          card.dataset.inview = "";
          io.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(card);
    return () => io.disconnect();
  }, []);

  const canTilt = () =>
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card || e.pointerType !== "mouse" || !canTilt()) return;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width; // 0 → 1
    const py = (e.clientY - r.top) / r.height;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      card.style.setProperty("--ry", `${(px - 0.5) * 12}deg`);
      card.style.setProperty("--rx", `${(0.5 - py) * 10}deg`);
      card.style.setProperty("--mx", `${px * 100}%`);
      card.style.setProperty("--my", `${py * 100}%`);
      card.style.setProperty("--px", `${px - 0.5}`);
      card.style.setProperty("--py", `${py - 0.5}`);
    });
  };

  const onLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    cancelAnimationFrame(frame.current);
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
    card.style.setProperty("--px", "0");
    card.style.setProperty("--py", "0");
  };

  return (
    <div
      className={cn("group/portrait relative [perspective:1100px]", className)}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div
        ref={cardRef}
        className="relative transition-transform duration-500 ease-(--ease-precise) [transform-style:preserve-3d] [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] group-hover/portrait:duration-150"
      >
        {/* Viewfinder corners */}
        {[
          "-top-3 -start-3 border-t border-s",
          "-top-3 -end-3 border-t border-e",
          "-bottom-3 -start-3 border-b border-s",
          "-bottom-3 -end-3 border-b border-e",
        ].map((pos, i) => (
          <span
            key={i}
            aria-hidden
            className={cn(
              "portrait-corner absolute size-5 border-line-strong transition-all duration-500 ease-(--ease-precise)",
              "group-hover/portrait:size-6 group-hover/portrait:border-signal",
              pos,
            )}
            style={{ animationDelay: `${500 + i * 80}ms` }}
          />
        ))}

        {/* Photo */}
        <div className="relative aspect-4/5 overflow-hidden rounded-lg border border-line bg-ink-2">
          <Image
            src={src}
            alt={alt}
            placeholder="blur"
            preload
            sizes="(min-width: 1024px) 340px, 260px"
            className="h-full w-full object-cover transition-transform duration-700 ease-(--ease-precise) group-hover/portrait:scale-[1.04]"
          />
          {/* Sheen following the cursor */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 mix-blend-soft-light transition-opacity duration-300 group-hover/portrait:opacity-100"
            style={{
              background:
                "radial-gradient(circle at var(--mx,50%) var(--my,30%), rgba(255,255,255,0.55), transparent 55%)",
            }}
          />
          {/* Scan line: once on load, again on every hover */}
          <span aria-hidden className="portrait-scan portrait-scan--load" />
          <span aria-hidden className="portrait-scan portrait-scan--hover" />
        </div>

        {/* Floating skill chips (sit in front of the photo → parallax) */}
        <ul className="contents">
          {skills.slice(0, 3).map((skill, i) => (
            <li
              key={skill}
              // 2D parallax (stays crisp): chips drift toward the cursor, each at its own depth
              className={cn(
                "absolute z-10 transition-[translate] duration-500 ease-(--ease-precise) group-hover/portrait:duration-150",
                chipSlots[i],
              )}
              style={{
                translate: `calc(var(--px, 0) * ${18 + i * 8}px) calc(var(--py, 0) * ${14 + i * 6}px)`,
              }}
            >
              <span
                className="portrait-chip flex h-9 items-center gap-2 rounded-md border border-line bg-ink/85 px-3 text-[0.8125rem] font-medium whitespace-nowrap text-bone shadow-[0_8px_24px_-12px_rgb(0_0_0/0.5)] backdrop-blur-md transition-colors duration-300 group-hover/portrait:border-line-strong"
                style={{ animationDelay: `${900 + i * 150}ms, ${1500 + i * 700}ms` }}
              >
                <span aria-hidden className="size-1.5 rounded-full bg-signal" />
                {skill}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
