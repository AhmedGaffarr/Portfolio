import { cn } from "@/lib/cn";

/** Tech tag: mono, uppercase, hairline border, 4px corners. */
export function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center rounded-sm border border-line px-2.5 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-mist",
        className,
      )}
    >
      {children}
    </span>
  );
}
