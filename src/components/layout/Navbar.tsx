"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cn } from "@/lib/cn";
import { sectionIds, type SectionId } from "@/lib/sections";
import { LanguageSwitch } from "./LanguageSwitch";
import { ThemeToggle } from "./ThemeToggle";

type Props = { lang: Locale; dict: Dictionary["nav"] };

/**
 * Tracks which section is in the middle band of the viewport.
 *
 * `jumpTo(id)` is for nav clicks: it highlights the target immediately and
 * ignores the sections the smooth scroll passes on the way, so the blue line
 * moves once instead of stepping back and forth. The lock releases when the
 * scroll settles, or as soon as the user scrolls by hand (wheel/touch/keys).
 */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<SectionId | null>(null);
  const lockRef = useRef(false);
  const inViewRef = useRef<SectionId | null>(null); // latest section seen while locked
  const releaseRef = useRef<() => void>(() => {});

  useEffect(() => {
    if (!enabled) return;
    const els = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          inViewRef.current = entry.target.id as SectionId;
          if (!lockRef.current) setActive(inViewRef.current);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      releaseRef.current();
    };
  }, [enabled]);

  const jumpTo = useCallback((id: SectionId) => {
    releaseRef.current(); // cancel any previous jump
    setActive(id);
    lockRef.current = true;

    let settle: ReturnType<typeof setTimeout>;
    const safety = setTimeout(() => release(), 2000);

    function release(syncToView = false) {
      if (!lockRef.current) return;
      lockRef.current = false;
      clearTimeout(settle);
      clearTimeout(safety);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", onEnd);
      window.removeEventListener("wheel", onUser);
      window.removeEventListener("touchstart", onUser);
      window.removeEventListener("keydown", onUser);
      releaseRef.current = () => {};
      if (syncToView && inViewRef.current) setActive(inViewRef.current);
    }
    // Scroll finished: keep the clicked target (short/last sections may never reach mid-screen).
    const onEnd = () => release();
    // Fallback for browsers without `scrollend`: settle 150ms after the last scroll event.
    const onScroll = () => {
      clearTimeout(settle);
      settle = setTimeout(onEnd, 150);
    };
    // User took over mid-flight: follow whatever is actually on screen.
    const onUser = () => release(true);

    settle = setTimeout(onEnd, 150); // already at the target → nothing scrolls
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", onEnd);
    window.addEventListener("wheel", onUser, { passive: true });
    window.addEventListener("touchstart", onUser, { passive: true });
    window.addEventListener("keydown", onUser);
    releaseRef.current = () => release();
  }, []);

  return [enabled ? active : null, jumpTo] as const;
}

function useScrolled(threshold = 8) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    const raf = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [threshold]);
  return scrolled;
}

export function Navbar({ lang, dict }: Props) {
  const pathname = usePathname();
  const onHome = pathname === `/${lang}`;
  const [active, jumpTo] = useActiveSection(onHome);
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  const listRef = useRef<HTMLUListElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);

  const hrefFor = (id: SectionId) => (onHome ? `#${id}` : `/${lang}#${id}`);

  /** Logo / "Home": glide to the very top and clean the URL (no #hash). */
  const goTop = (e: React.MouseEvent) => {
    setOpen(false);
    if (!onHome) return; // Link navigates to /{lang}, which starts at the top
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    history.replaceState(null, "", `/${lang}`);
    jumpTo("home");
  };

  // Any in-page link to a section (hero CTAs, scroll hint, future buttons) gets the
  // same one-move highlight as the nav links.
  useEffect(() => {
    if (!onHome) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href^='#']");
      if (!a || a.closest("header")) return; // header links handle themselves
      const id = a.getAttribute("href")!.slice(1) as SectionId;
      if ((sectionIds as readonly string[]).includes(id)) jumpTo(id);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [onHome, jumpTo]);

  // Slide the blue line under the active link (direct DOM write — no re-render).
  const moveIndicator = useCallback(() => {
    const bar = indicatorRef.current;
    const list = listRef.current;
    if (!bar || !list) return;
    const link = active ? list.querySelector<HTMLElement>(`[data-id="${active}"]`) : null;
    if (!link) {
      bar.style.opacity = "0";
      return;
    }
    bar.style.opacity = "1";
    bar.style.width = `${link.offsetWidth}px`;
    bar.style.transform = `translateX(${link.offsetLeft}px)`;
  }, [active]);

  useLayoutEffect(() => {
    moveIndicator();
    window.addEventListener("resize", moveIndicator);
    document.fonts?.ready.then(moveIndicator);
    return () => window.removeEventListener("resize", moveIndicator);
  }, [moveIndicator, lang]);

  // Mobile menu: lock scroll, Escape to close, manage focus.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => firstMenuLinkRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 1280 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ease-(--ease-precise)",
        // Note: no backdrop-filter while the menu is open — it would trap the fixed menu panel.
        open
          ? "border-line bg-ink"
          : scrolled
            ? "border-line bg-ink/85 backdrop-blur-md supports-backdrop-filter:bg-ink/75"
            : "border-transparent bg-transparent",
      )}
    >
      <div className="container-page flex h-18 items-center justify-between gap-6">
        {/* Logo */}
        <Link
          href={`/${lang}`}
          aria-label={`Ahmed Hassan — ${dict.home}`}
          onClick={goTop}
          className="-m-1 rounded-sm p-1"
        >
          <Logo size={34} />
        </Link>

        {/* Desktop links */}
        <nav aria-label={dict.primary} className="hidden xl:block">
          <ul ref={listRef} className="relative flex items-center gap-x-5 2xl:gap-x-7">
            {sectionIds.map((id) => {
              const isActive = active === id;
              return (
                <li key={id}>
                  <a
                    data-id={id}
                    href={hrefFor(id)}
                    aria-current={isActive ? "location" : undefined}
                    onClick={(e) => (id === "home" ? goTop(e) : onHome && jumpTo(id))}
                    className={cn(
                      "block py-2 text-[0.8125rem] font-medium whitespace-nowrap transition-colors duration-200",
                      isActive ? "text-bone" : "text-mist hover:text-bone",
                    )}
                  >
                    {dict[id]}
                  </a>
                </li>
              );
            })}
            {/* Active line ━━━● */}
            <span
              ref={indicatorRef}
              aria-hidden
              className="pointer-events-none absolute -bottom-1.5 left-0 h-px bg-signal opacity-0 transition-[transform,width,opacity] duration-400 ease-(--ease-precise)"
            >
              <span className="absolute -end-0.5 -top-[2px] size-[5px] rounded-full bg-signal" />
            </span>
          </ul>
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <LanguageSwitch lang={lang} label={dict.language} />
          <ThemeToggle labels={{ toLight: dict.toLight, toDark: dict.toDark }} />
          <a
            href={hrefFor("contact")}
            className="group ms-2 hidden h-9 items-center gap-2 rounded-md bg-signal px-4 font-display text-[0.8125rem] font-semibold text-on-signal transition-colors duration-200 hover:bg-signal-hover sm:inline-flex"
          >
            {dict.cta}
            <svg
              aria-hidden
              width="12"
              height="12"
              viewBox="0 0 14 14"
              fill="none"
              className="transition-transform duration-300 ease-(--ease-precise) group-hover:translate-x-[3px] group-hover:-translate-y-[3px] rtl:-scale-x-100 rtl:group-hover:-translate-x-[3px]"
            >
              <path d="M3 11L11 3M5 3h6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
            </svg>
          </a>

          {/* Menu button (below xl) */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? dict.closeMenu : dict.openMenu}
            className="relative ms-1 grid size-9 place-items-center rounded-md border border-line text-bone transition-colors hover:border-line-strong xl:hidden"
          >
            <span
              className={cn(
                "absolute h-px w-4 bg-current transition-transform duration-300 ease-(--ease-precise)",
                open ? "rotate-45" : "-translate-y-[3.5px]",
              )}
            />
            <span
              className={cn(
                "absolute h-px w-4 bg-current transition-transform duration-300 ease-(--ease-precise)",
                open ? "-rotate-45" : "translate-y-[3.5px]",
              )}
            />
          </button>
        </div>
      </div>

      {/* Mobile / tablet menu */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={dict.menu}
        inert={!open}
        className={cn(
          "fixed inset-x-0 top-18 bottom-0 overflow-y-auto bg-ink transition-[opacity,visibility] duration-300 ease-(--ease-precise) xl:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <nav aria-label={dict.primary} className="container-page flex min-h-full flex-col pt-6 pb-10">
          <ul className="border-t border-line">
            {sectionIds.map((id, i) => {
              const isActive = active === id;
              return (
                <li
                  key={id}
                  className={cn(
                    "border-b border-line transition-[opacity,translate] duration-500 ease-(--ease-precise)",
                    open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
                  )}
                  style={{ transitionDelay: open ? `${80 + i * 35}ms` : "0ms" }}
                >
                  <a
                    ref={i === 0 ? firstMenuLinkRef : undefined}
                    href={hrefFor(id)}
                    aria-current={isActive ? "location" : undefined}
                    onClick={(e) => {
                      if (id === "home") return goTop(e);
                      setOpen(false);
                      if (onHome) jumpTo(id);
                    }}
                    className="group flex items-center gap-5 py-4"
                  >
                    <span className={cn("eyebrow w-6", isActive && "text-signal")}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "font-display text-[1.625rem] leading-tight font-semibold tracking-[-0.02em] transition-colors sm:text-[2rem]",
                        isActive ? "text-bone" : "text-mist group-hover:text-bone",
                      )}
                    >
                      {dict[id]}
                    </span>
                    {isActive && (
                      <span aria-hidden className="ms-auto flex w-10 items-center">
                        <span className="h-px flex-1 bg-signal" />
                        <span className="size-[5px] rounded-full bg-signal" />
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div
            className={cn(
              "mt-auto pt-10 transition-opacity duration-500 sm:hidden",
              open ? "opacity-100 delay-300" : "opacity-0",
            )}
          >
            <a
              href={hrefFor("contact")}
              onClick={() => setOpen(false)}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-md bg-signal font-display text-[0.9375rem] font-semibold text-on-signal"
            >
              {dict.cta}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
