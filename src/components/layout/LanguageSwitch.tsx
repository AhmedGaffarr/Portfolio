"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { localeMeta, locales, type Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";

type Props = { lang: Locale; label: string; className?: string };

/** EN | AR segmented switch. Keeps the current page + section, remembers the choice. */
export function LanguageSwitch({ lang, label, className }: Props) {
  const pathname = usePathname();
  const router = useRouter();
  const rest = pathname.replace(/^\/(en|ar)(?=\/|$)/, "");

  return (
    <div
      role="group"
      aria-label={label}
      dir="ltr"
      className={cn("flex h-9 items-center rounded-md border border-line p-0.5", className)}
    >
      {locales.map((l) => {
        const active = l === lang;
        const href = `/${l}${rest}`;
        return (
          <Link
            key={l}
            href={href}
            hrefLang={l}
            lang={l}
            aria-current={active ? "true" : undefined}
            aria-label={localeMeta[l].label}
            onClick={(e) => {
              document.cookie = `locale=${l}; path=/; max-age=31536000; samesite=lax`;
              if (active) {
                e.preventDefault();
                return;
              }
              e.preventDefault();
              router.push(`${href}${window.location.hash}`, { scroll: false });
            }}
            className={cn(
              "grid h-full min-w-8 place-items-center rounded-sm px-2 font-mono text-[0.6875rem] tracking-[0.12em] transition-colors duration-200",
              active ? "bg-ink-3 text-bone" : "text-mist hover:text-bone",
            )}
          >
            {l.toUpperCase()}
          </Link>
        );
      })}
    </div>
  );
}
