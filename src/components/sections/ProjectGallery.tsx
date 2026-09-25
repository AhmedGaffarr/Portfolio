"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type Labels = { close: string; prev: string; next: string; of: string };

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  images: StaticImageData[];
  captions: string[];
  labels: Labels;
  startAt?: number;
};

/**
 * Full-screen image gallery for a project (native <dialog>: focus trap + Esc built in).
 * ← / → to move (mirrored in Arabic), click the backdrop or × to close.
 */
export function ProjectGallery({ open, onClose, title, images, captions, labels, startAt = 0 }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(startAt);
  const count = images.length;

  const go = useCallback((delta: number) => setIndex((i) => (i + delta + count) % count), [count]);

  // open / close the native dialog
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = "hidden";
    }
    if (!open && dialog.open) dialog.close();
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // keyboard navigation
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      const rtl = document.documentElement.dir === "rtl";
      if (e.key === "ArrowRight") go(rtl ? -1 : 1);
      if (e.key === "ArrowLeft") go(rtl ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);

  const current = images[index];

  // swipe on touch screens (mirrored in Arabic)
  const touchX = useRef<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => (touchX.current = e.touches[0].clientX);
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) < 40) return;
    const rtl = document.documentElement.dir === "rtl";
    go((dx < 0) !== rtl ? 1 : -1);
  };

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={() => {
        document.body.style.overflow = "";
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close(); // backdrop click
      }}
      className="m-auto h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-bone backdrop:bg-ink/90 backdrop:backdrop-blur-sm open:animate-[rise_400ms_var(--ease-precise)_both]"
    >
      <div className="mx-auto flex h-full max-w-7xl flex-col px-4 py-4 sm:px-6 md:py-6" onClick={(e) => e.target === e.currentTarget && ref.current?.close()}>
        {/* top bar */}
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="truncate font-display text-lg font-bold">{title}</p>
            <p className="font-mono text-xs text-mist rtl:font-sans" aria-live="polite">
              {index + 1} {labels.of} {count} · {captions[index]}
            </p>
          </div>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label={labels.close}
            className="grid size-10 shrink-0 place-items-center rounded-md border border-line bg-ink-2 transition-colors hover:border-signal"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
              <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>
        </div>

        {/* stage */}
        <div className="relative mt-4 flex min-h-0 flex-1 items-center justify-center" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} onClick={(e) => e.target === e.currentTarget && ref.current?.close()}>
          {current && (
            <div key={index} className="absolute inset-0 animate-[rise_350ms_var(--ease-precise)_both] md:inset-x-14">
              <Image
                src={current}
                alt={captions[index]}
                fill
                sizes="(min-width: 1280px) 1216px, 94vw"
                className="object-contain drop-shadow-2xl"
              />
            </div>
          )}

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={labels.prev}
                className="absolute start-0 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-md border border-line bg-ink-2/90 backdrop-blur transition-colors hover:border-signal md:-start-2"
              >
                <svg width="16" height="16" viewBox="0 0 14 14" fill="none" aria-hidden className="rtl:-scale-x-100">
                  <path d="M13 7H2M6 3L2 7l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={labels.next}
                className="absolute end-0 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-md border border-line bg-ink-2/90 backdrop-blur transition-colors hover:border-signal md:-end-2"
              >
                <svg width="16" height="16" viewBox="0 0 14 14" fill="none" aria-hidden className="rtl:-scale-x-100">
                  <path d="M1 7h11M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
                </svg>
              </button>
            </>
          )}
        </div>

        {/* thumbnails */}
        {count > 1 && (
          <ul className="mt-4 flex justify-center gap-2 overflow-x-auto pb-1">
            {images.map((img, i) => (
              <li key={i} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`${i + 1} ${labels.of} ${count}: ${captions[i]}`}
                  aria-current={i === index ? "true" : undefined}
                  className={cn(
                    "block overflow-hidden rounded-md border-2 transition-all duration-200",
                    i === index ? "border-signal" : "border-transparent opacity-50 hover:opacity-100",
                  )}
                >
                  <Image src={img} alt="" sizes="96px" className="h-12 w-20 object-cover object-top md:h-14 md:w-24" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </dialog>
  );
}
