import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "link";
type Icon = "right" | "out" | "down" | "none";

type ButtonProps = {
  href: string;
  variant?: Variant;
  children: ReactNode;
  /** "right" → internal, "out" ↗ external, "down" ↓ download. */
  icon?: Icon;
  className?: string;
} & Omit<ComponentProps<"a">, "href" | "className" | "children">;

const base =
  "group relative inline-flex items-center justify-center gap-3 font-display font-semibold text-[0.9375rem] tracking-[-0.01em] transition-colors duration-200 ease-(--ease-precise)";

const variants: Record<Variant, string> = {
  primary:
    "h-12 px-6 rounded-md bg-signal text-on-signal hover:bg-signal-hover active:translate-y-px",
  secondary:
    "h-12 px-6 rounded-md border border-line text-bone hover:border-line-strong hover:bg-ink-3 active:translate-y-px",
  link: "text-bone",
};

const motion = "transition-transform duration-300 ease-(--ease-precise)";

function IconGlyph({ kind }: { kind: Exclude<Icon, "none"> }) {
  if (kind === "down") {
    return (
      <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="none" className={cn(motion, "group-hover:translate-y-[3px]")}>
        <path d="M7 1v9M3 6.5l4 4 4-4M2 13h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
      </svg>
    );
  }
  if (kind === "out") {
    return (
      <svg
        aria-hidden
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        className={cn(
          motion,
          "rtl:-scale-x-100 group-hover:translate-x-[3px] group-hover:-translate-y-[3px] rtl:group-hover:-translate-x-[3px]",
        )}
      >
        <path d="M3 11L11 3M5 3h6v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
      </svg>
    );
  }
  return (
    <svg
      aria-hidden
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      className={cn(motion, "rtl:-scale-x-100 group-hover:translate-x-[5px] rtl:group-hover:-translate-x-[5px]")}
    >
      <path d="M1 7h11M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}

/**
 * Buttons: sharp 6px corners, icon nudges on hover.
 * `link` variant = "VIEW PROJECT ━━━━▸" — the line extends on hover.
 */
export function Button({ href, variant = "primary", icon = "right", children, className, ...rest }: ButtonProps) {
  const content =
    variant === "link" ? (
      <>
        <span className="eyebrow text-bone">{children}</span>
        <span className="relative flex items-center text-signal">
          <span className="block h-px w-10 bg-current transition-[width] duration-300 ease-(--ease-precise) group-hover:w-16" />
          <svg aria-hidden width="8" height="10" viewBox="0 0 8 10" className="-ms-px rtl:-scale-x-100">
            <path d="M0 0l8 5-8 5z" fill="currentColor" />
          </svg>
        </span>
      </>
    ) : (
      <>
        <span>{children}</span>
        {icon !== "none" && <IconGlyph kind={icon} />}
      </>
    );

  const classes = cn(base, variants[variant], className);
  const isHttp = /^https?:/.test(href);
  // Plain <a> for in-page anchors, files, mail and external links; <Link> for app routes.
  const plain = isHttp || href.startsWith("#") || href.startsWith("mailto:") || rest.download !== undefined;

  if (plain) {
    return (
      <a href={href} className={classes} {...(isHttp ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {content}
    </Link>
  );
}
