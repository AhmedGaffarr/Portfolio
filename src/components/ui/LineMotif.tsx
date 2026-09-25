import { cn } from "@/lib/cn";

type LineMotifProps = {
  /** Tailwind width class for the line, e.g. "w-24" or "flex-1". */
  width?: string;
  /** Show the terminal dot (━━━●). */
  dot?: boolean;
  /** Draw itself when revealed (needs a <Reveal> parent) instead of being static. */
  animated?: boolean;
  tone?: "signal" | "line";
  className?: string;
};

/**
 * The signature motif: a thin line ending in a dot — trajectory, precision,
 * connection. Use sparingly: headings, active nav, key transitions.
 */
export function LineMotif({
  width = "w-24",
  dot = true,
  animated = true,
  tone = "signal",
  className,
}: LineMotifProps) {
  const color = tone === "signal" ? "bg-signal" : "bg-line-strong";
  return (
    <span aria-hidden className={cn("relative flex items-center", width, className)}>
      <span
        {...(animated ? { "data-draw": "" } : {})}
        className={cn("block h-px w-full", color)}
      />
      {dot && (
        <span
          {...(animated ? { "data-draw-dot": "" } : {})}
          className={cn("absolute -end-[3px] size-[7px] rounded-full", color)}
        />
      )}
    </span>
  );
}
