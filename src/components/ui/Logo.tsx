import { useId } from "react";
import { cn } from "@/lib/cn";

type LogoProps = {
  /** Rendered height in px (width follows the square viewBox). */
  size?: number;
  /** "light" = off-white letters (for dark backgrounds). */
  tone?: "light" | "dark";
  className?: string;
  title?: string;
};

/**
 * AH monogram — shared stem, crossbar runs in front of the A's left leg
 * and behind everything else. Geometry matches /public/brand/ah-logo*.svg.
 */
export function Logo({ size = 40, tone = "light", className, title = "Ahmed Hassan" }: LogoProps) {
  const id = useId().replace(/:/g, "");
  const letters = tone === "light" ? "var(--color-bone)" : "#111318";
  const bar = "var(--color-signal)";
  const barPoints = "41.1,102 170,102 170,118 36.5,118";

  return (
    <svg
      width={size}
      height={size}
      viewBox="-3 -12 204 204"
      fill="none"
      role="img"
      aria-label={title}
      className={cn("shrink-0", className)}
    >
      <defs>
        <clipPath id={`${id}-base`}>
          <rect x="-20" y="-20" width="240" height="198" />
        </clipPath>
        <clipPath id={`${id}-a`}>
          <rect x="20" y="0" width="42" height="200" />
        </clipPath>
      </defs>
      <polygon points={barPoints} fill={bar} />
      <g clipPath={`url(#${id}-base)`}>
        <path
          d="M26.57 182 L70 30 L110 170 L110 30"
          stroke={letters}
          strokeWidth="16"
          strokeLinejoin="miter"
          strokeMiterlimit="20"
          strokeLinecap="square"
        />
      </g>
      <path d="M170 30 L170 170" stroke={letters} strokeWidth="16" strokeLinecap="square" />
      <g clipPath={`url(#${id}-a)`}>
        <polygon points={barPoints} fill={bar} />
      </g>
    </svg>
  );
}
