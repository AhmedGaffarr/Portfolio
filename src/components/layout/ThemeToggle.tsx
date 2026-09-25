"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";

type Theme = "dark" | "light";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const getTheme = (): Theme =>
  document.documentElement.dataset.theme === "light" ? "light" : "dark";
const getServerTheme = (): Theme => "dark";

function applyTheme(next: Theme) {
  const set = () => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "startViewTransition" in document) {
    document.startViewTransition(set);
  } else {
    set();
  }
}

type Props = { labels: { toLight: string; toDark: string }; className?: string };

/** Sun in dark mode (→ light), moon in light mode (→ dark). */
export function ThemeToggle({ labels, className }: Props) {
  // React re-renders <html> on client navigations (e.g. EN → AR) and drops
  // data-theme; restore the saved choice before the browser paints.
  const pathname = usePathname();
  useLayoutEffect(() => {
    try {
      const saved = localStorage.getItem("theme");
      if ((saved === "light" || saved === "dark") && document.documentElement.dataset.theme !== saved) {
        document.documentElement.dataset.theme = saved;
      }
    } catch {}
  }, [pathname]);

  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);
  const isDark = theme === "dark";
  const label = isDark ? labels.toLight : labels.toDark;

  return (
    <button
      type="button"
      onClick={() => applyTheme(isDark ? "light" : "dark")}
      aria-label={label}
      title={label}
      className={cn(
        "relative grid size-9 place-items-center rounded-md border border-line text-mist transition-colors duration-200 hover:border-line-strong hover:text-bone",
        className,
      )}
    >
      {/* Moon */}
      <svg
        aria-hidden
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        className={cn(
          "absolute transition-all duration-300 ease-(--ease-precise)",
          isDark ? "scale-75 -rotate-45 opacity-0" : "scale-100 rotate-0 opacity-100",
        )}
      >
        <path
          d="M13.5 9.6A5.8 5.8 0 0 1 6.4 2.5a5.8 5.8 0 1 0 7.1 7.1Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
      {/* Sun */}
      <svg
        aria-hidden
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        className={cn(
          "absolute transition-all duration-300 ease-(--ease-precise)",
          isDark ? "scale-100 rotate-0 opacity-100" : "scale-75 rotate-45 opacity-0",
        )}
      >
        <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M8 1v1.6M8 13.4V15M1 8h1.6M13.4 8H15M3.05 3.05l1.13 1.13M11.82 11.82l1.13 1.13M3.05 12.95l1.13-1.13M11.82 4.18l1.13-1.13"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="square"
        />
      </svg>
    </button>
  );
}
