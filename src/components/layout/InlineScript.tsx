"use client";

/**
 * Runs a tiny script during HTML parsing (before first paint).
 * On the client React only sees an inert `text/plain` tag, which avoids the
 * "Encountered a script tag" dev warning. See Next.js docs:
 * guides/preventing-flash-before-hydration.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
