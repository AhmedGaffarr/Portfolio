"use client";

import Image, { type StaticImageData } from "next/image";
import { flushSync } from "react-dom";
import { useRef, useState } from "react";
import { LaptopMockup, SpotlightCard } from "@/components/ui";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cn } from "@/lib/cn";
import { ProjectGallery } from "./ProjectGallery";

type Dict = Dictionary["projects"];
type Item = Dict["items"][number];
export type Media = Record<string, { images: StaticImageData[]; cover: number }>;

const pad = (n: number) => String(n + 1).padStart(2, "0");

/** Run a DOM update inside a View Transition when supported (smooth morph), otherwise instantly. */
function withTransition(update: () => void): Promise<void> {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("startViewTransition" in document)) {
    flushSync(update);
    return Promise.resolve();
  }
  return document.startViewTransition(() => flushSync(update)).updateCallbackDone;
}

function Badge({ item }: { item: Item }) {
  return (
    <span
      className={cn(
        "rounded-sm px-2.5 py-1 text-xs font-semibold",
        item.featured ? "bg-signal text-on-signal" : "border border-line-strong bg-ink/85 text-bone backdrop-blur",
      )}
    >
      {item.badge}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Overview card — all three visible at once                           */
/* ------------------------------------------------------------------ */
function OverviewCard({ item, index, media, dict, onOpen }: { item: Item; index: number; media: Media[string]; dict: Dict; onOpen: () => void }) {
  return (
    <SpotlightCard className="h-full">
      <button type="button" data-card={item.id} onClick={onOpen} className="group/ov flex h-full w-full flex-col p-5 text-start xl:p-6 [@media(max-height:760px)]:lg:p-4" aria-label={`${dict.open}: ${item.name}`}>
        <div className="relative px-[7%] pt-2 pb-1">
          <LaptopMockup
            src={media.images[media.cover]}
            alt={item.captions[media.cover]}
            sizes="(min-width: 1024px) 340px, 80vw"
            style={{ viewTransitionName: `pj-cover-${item.id}` }}
            imageClassName="transition-transform duration-700 ease-(--ease-precise) group-hover/ov:scale-[1.04]"
          />
          <span className="absolute start-0 top-0">
            <Badge item={item} />
          </span>
        </div>

        <div className="mt-5 flex items-baseline gap-3">
          <span className="font-mono text-xs text-signal">{pad(index)}</span>
          <h3 className="font-display text-[1.375rem] leading-tight font-bold tracking-[-0.02em] rtl:tracking-normal" style={{ viewTransitionName: `pj-title-${item.id}` }}>
            {item.name}
          </h3>
        </div>
        {item.tagline && <p className="mt-1.5 text-sm font-medium text-bone/80">{item.tagline}</p>}
        <p className="mt-2 line-clamp-3 text-sm leading-[1.6] text-mist [@media(max-height:760px)]:lg:line-clamp-2">{item.description}</p>

        <span className="mt-auto flex items-center gap-3 pt-5 text-sm font-semibold text-bone">
          {dict.open}
          <span aria-hidden className="flex items-center text-signal">
            <span className="block h-px w-8 bg-current transition-[width] duration-300 ease-(--ease-precise) group-hover/ov:w-14" />
            <svg width="7" height="9" viewBox="0 0 7 9" className="-ms-px rtl:-scale-x-100">
              <path d="M0 0l7 4.5L0 9z" fill="currentColor" />
            </svg>
          </span>
        </span>
      </button>
    </SpotlightCard>
  );
}

/* ------------------------------------------------------------------ */
/* Detail view — the chosen project, enlarged                          */
/* ------------------------------------------------------------------ */
function Detail({ item, index, media, dict, onGallery }: { item: Item; index: number; media: Media[string]; dict: Dict; onGallery: () => void }) {
  const steps = [
    { key: "challenge", label: dict.labels.challenge },
    { key: "action", label: dict.labels.action },
    { key: "result", label: dict.labels.result },
  ] as const;

  return (
    <SpotlightCard className="grid overflow-hidden lg:grid-cols-12">
      <div className="relative flex items-center p-6 md:p-8 lg:col-span-6">
        <button type="button" onClick={onGallery} aria-label={`${dict.viewProject}: ${item.name}`} className="group/cover relative w-full px-[4%] pt-8">
          <LaptopMockup
            src={media.images[media.cover]}
            alt={item.captions[media.cover]}
            sizes="(min-width: 1024px) 560px, 90vw"
            style={{ viewTransitionName: `pj-cover-${item.id}` }}
            imageClassName="transition-transform duration-700 ease-(--ease-precise) group-hover/cover:scale-[1.03]"
          />
          <span className="absolute start-0 top-0">
            <Badge item={item} />
          </span>
          <span className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center opacity-0 transition-opacity duration-300 group-hover/cover:opacity-100">
            <span className="rounded-md bg-ink/85 px-3.5 py-2 text-sm font-medium text-bone backdrop-blur">
              {dict.viewProject} · {media.images.length} {dict.imagesLabel}
            </span>
          </span>
        </button>
      </div>

      <div className="flex flex-col p-6 pt-0 md:p-8 md:pt-0 lg:col-span-6 lg:ps-2 lg:pt-8 xl:p-10 xl:ps-2">
        <span className="font-mono text-xs text-signal">{pad(index)}</span>
        <h3 className="mt-2 text-h2" style={{ viewTransitionName: `pj-title-${item.id}` }}>
          {item.name}
        </h3>
        {item.tagline && <p className="mt-2 font-display text-[1.0625rem] font-semibold text-bone/80">{item.tagline}</p>}
        <p className="mt-3 text-sm leading-[1.65] text-mist">{item.description}</p>

        <dl className="mt-6 space-y-3.5 border-t border-line pt-5">
          {steps.map((s, i) => (
            <div key={s.key} className="grid gap-1 sm:grid-cols-[6.5rem_1fr] sm:gap-4">
              <dt className="flex items-baseline gap-2">
                <span className="font-mono text-[0.6875rem] text-signal">{pad(i)}</span>
                <span className="eyebrow font-bold text-bone">{s.label}</span>
              </dt>
              <dd className={cn("text-sm leading-[1.6]", s.key === "result" ? "text-bone" : "text-mist")}>{item[s.key]}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-6 flex flex-wrap gap-1.5">
          {item.tags.map((t) => (
            <li key={t} dir="ltr" className="rounded-sm border border-line bg-ink/50 px-2.5 py-1 text-xs font-medium text-bone">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-4 lg:mt-auto lg:pt-6">
          <button
            type="button"
            onClick={onGallery}
            className="inline-flex h-11 items-center gap-2.5 rounded-md bg-signal px-5 text-sm font-semibold text-on-signal transition-colors hover:bg-signal-hover"
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden>
              <rect x="1.5" y="2.5" width="13" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
              <path d="M1.5 11l3.5-3.5 3 3 2-2 4.5 4.5" stroke="currentColor" strokeWidth="1.4" />
              <circle cx="11" cy="6" r="1.2" fill="currentColor" />
            </svg>
            {dict.viewProject}
          </button>
          <span className="text-sm text-mist">
            {media.images.length} {dict.imagesLabel}
          </span>
        </div>
      </div>
    </SpotlightCard>
  );
}

/* ------------------------------------------------------------------ */
/* Explorer                                                            */
/* ------------------------------------------------------------------ */
export function ProjectsExplorer({ dict, media }: { dict: Dict; media: Media }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [gallery, setGallery] = useState<{ id: string; key: number } | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  const scrollToTop = () => {
    const el = document.getElementById("projects");
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: "instant" as ScrollBehavior, block: "start" });
  };

  const choose = (id: string | null) => {
    withTransition(() => {
      setSelected(id);
      scrollToTop();
    }).then(() => {
      // keyboard / screen-reader users land on the new view: Back button, or the card they came from
      const target = id
        ? rootRef.current?.querySelector<HTMLElement>("[data-focus-target]")
        : rootRef.current?.querySelector<HTMLElement>(`[data-card="${selected}"]`);
      target?.focus({ preventScroll: true });
    });
  };

  const selectedIndex = dict.items.findIndex((p) => p.id === selected);
  const current = selectedIndex >= 0 ? dict.items[selectedIndex] : null;

  return (
    <div ref={rootRef}>
      {!current ? (
        /* ---------- all projects ---------- */
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {dict.items.map((item, i) => (
            <li key={item.id}>
              <OverviewCard item={item} index={i} media={media[item.id]} dict={dict} onOpen={() => choose(item.id)} />
            </li>
          ))}
        </ul>
      ) : (
        /* ---------- one project open ---------- */
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              data-focus-target
              onClick={() => choose(null)}
              className="group inline-flex h-10 items-center gap-2.5 rounded-md border border-line px-4 text-sm font-medium text-bone transition-colors hover:border-signal"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className="transition-transform duration-300 group-hover:-translate-x-1 rtl:-scale-x-100 rtl:group-hover:translate-x-1">
                <path d="M13 7H2M6 3L2 7l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
              </svg>
              {dict.back}
            </button>

            {/* the other projects, minimized */}
            <div className="flex items-center gap-2">
              <span className="me-1 hidden text-xs text-mist sm:inline">{dict.otherProjects}</span>
              {dict.items
                .map((item, i) => ({ item, i }))
                .filter(({ item }) => item.id !== current.id)
                .map(({ item, i }) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => choose(item.id)}
                    className="group/min flex h-10 items-center gap-2.5 rounded-md border border-line bg-ink-2 ps-1 pe-3 text-sm text-mist transition-colors hover:border-line-strong hover:text-bone"
                  >
                    <span className="relative h-8 w-12 overflow-hidden rounded-sm border border-line" style={{ viewTransitionName: `pj-cover-${item.id}` }}>
                      <Image src={media[item.id].images[media[item.id].cover]} alt="" fill sizes="48px" className="object-cover object-top" />
                    </span>
                    <span className="font-mono text-[0.6875rem] text-signal">{pad(i)}</span>
                    <span className="max-w-32 truncate font-medium" style={{ viewTransitionName: `pj-title-${item.id}` }}>
                      {item.name}
                    </span>
                  </button>
                ))}
            </div>
          </div>

          <Detail
            item={current}
            index={selectedIndex}
            media={media[current.id]}
            dict={dict}
            onGallery={() => setGallery((g) => ({ id: current.id, key: (g?.key ?? 0) + 1 }))}
          />
        </div>
      )}

      {gallery && (
        <ProjectGallery
          key={gallery.key}
          open
          onClose={() => setGallery(null)}
          title={dict.items.find((p) => p.id === gallery.id)!.name}
          images={media[gallery.id].images}
          captions={dict.items.find((p) => p.id === gallery.id)!.captions}
          labels={dict.gallery}
          startAt={media[gallery.id].cover}
        />
      )}
    </div>
  );
}
