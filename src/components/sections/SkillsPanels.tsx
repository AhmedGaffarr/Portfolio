"use client";

import { useId, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cn } from "@/lib/cn";

type Dict = Dictionary["skills"];
type Category = Dict["categories"][number];

const pad = (n: number) => String(n + 1).padStart(2, "0");

/** Square +/× toggle — sharp, to match the boxy panels. */
function ToggleIcon({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative grid size-8 shrink-0 place-items-center rounded-sm border transition-colors duration-500 ease-(--ease-precise)",
        open
          ? "border-signal bg-signal text-on-signal"
          : "border-line-strong text-bone group-hover/box:border-signal",
      )}
    >
      {/* only the cross turns (+ → ×); the square stays square */}
      <span
        className={cn(
          "relative grid size-3 place-items-center transition-transform duration-500 ease-(--ease-precise)",
          open && "rotate-45",
        )}
      >
        <span className="absolute h-px w-3 bg-current" />
        <span className="absolute h-3 w-px bg-current" />
      </span>
    </span>
  );
}

function LearningDot({ label }: { label: string }) {
  return (
    <span className="flex items-center gap-2 text-xs text-mist">
      <span className="relative flex size-2">
        <span className="absolute inset-0 animate-ping rounded-full bg-signal opacity-60 [animation-duration:2.2s]" />
        <span className="relative size-2 rounded-full bg-signal" />
      </span>
      {label}
    </span>
  );
}

function Tags({ cat }: { cat: Category }) {
  const learning = cat.id === "learning";
  return (
    <ul className="flex flex-wrap gap-1.5">
      {cat.items.map((item) => (
        <li
          key={item}
          className={cn(
            "rounded-sm border px-2.5 py-1 text-[0.8125rem] font-medium transition-colors duration-200",
            learning
              ? "border-dashed border-line-strong text-mist hover:border-signal hover:text-bone"
              : "border-line bg-ink/50 text-bone hover:border-signal",
          )}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Box header: number, name, count, toggle. Same in closed and open states. */
function Header({ cat, i, dict, open }: { cat: Category; i: number; dict: Dict; open: boolean }) {
  return (
    <>
      <span className="font-mono text-xs text-signal">{pad(i)}</span>
      <span className="min-w-0 flex-1 text-start">
        <span className="block font-display text-[1rem] leading-snug font-bold tracking-[-0.01em] rtl:tracking-normal">
          {cat.name}
        </span>
        <span className="mt-1 flex items-center gap-3 text-[0.8125rem] text-mist">
          {cat.items.length} {dict.count}
          {cat.id === "learning" && <LearningDot label={dict.inProgress} />}
        </span>
      </span>
      <ToggleIcon open={open} />
    </>
  );
}

/**
 * Skills as a staircase of rectangular boxes.
 * Desktop: the steps span the full width; clicking a box stretches it across the
 * whole row to reveal its description and skills. Any number can be open at once.
 * Phones: stacked boxes that open downward (also independently).
 */
export function SkillsPanels({ dict }: { dict: Dict }) {
  // Any number of categories can be open; each stays open until its own button is clicked.
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set());
  const uid = useId();
  const toggle = (id: string) =>
    setOpen((cur) => {
      const next = new Set(cur);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <>
      {/* ---------- Desktop: staircase ---------- */}
      <ol className="hidden flex-col gap-2.5 lg:flex">
        {dict.categories.map((cat, i) => {
          const isOpen = open.has(cat.id);
          const learning = cat.id === "learning";
          const panelId = `${uid}-d-${cat.id}`;
          return (
            // Closed: the steps spread across the full width (first box far left, last box at the far edge).
            // Open: the box stretches across the whole row, edge to edge.
            <li key={cat.id} className="@container [--box:24rem]">
              <div
                style={{
                  marginInlineStart: isOpen ? 0 : `calc(${i} * (100% - var(--box)) / ${dict.categories.length - 1})`,
                }}
                className={cn(
                  "group/box relative flex items-stretch overflow-hidden rounded-md border transition-[width,margin,border-color] duration-700 ease-(--ease-precise)",
                  "bg-[linear-gradient(120deg,var(--color-ink-3),var(--color-ink-2)_70%)]",
                  learning && "border-dashed",
                  isOpen ? "w-full border-signal/60" : "w-(--box) border-line hover:border-line-strong",
                )}
              >
                {/* signal bar on the leading edge */}
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-y-0 start-0 w-[3px] origin-top bg-signal transition-transform duration-500 ease-(--ease-precise)",
                    isOpen ? "scale-y-100" : "scale-y-0 group-hover/box:scale-y-100",
                  )}
                />

                {/* Header (the button) — fixed size so it never reflows */}
                <button
                  type="button"
                  onClick={() => toggle(cat.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex h-[4.5rem] w-(--box) shrink-0 items-center gap-4 self-start px-5 [@media(max-height:820px)]:h-16"
                >
                  <Header cat={cat} i={i} dict={dict} open={isOpen} />
                </button>

                {/* Extension — grows to exactly its content height; laid out at its final
                    width from the start (container units) so the text never reflows mid-animation */}
                <div
                  id={panelId}
                  role="region"
                  aria-label={cat.name}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-700 ease-(--ease-precise)",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="min-h-0 overflow-hidden" inert={!isOpen}>
                    <div
                      className={cn(
                        "w-[calc(100cqw-var(--box))] border-s border-line px-6 py-4 transition-[opacity,translate] duration-500 ease-(--ease-precise) [@media(max-height:820px)]:py-3",
                        isOpen ? "translate-x-0 opacity-100 delay-300" : "-translate-x-4 opacity-0 rtl:translate-x-4",
                      )}
                    >
                      <p className="max-w-3xl text-sm leading-relaxed text-mist">{cat.description}</p>
                      <div className="mt-3">
                        <Tags cat={cat} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {/* ---------- Phones / tablets: stacked, opening downward ---------- */}
      <ol className="flex flex-col gap-2.5 lg:hidden">
        {dict.categories.map((cat, i) => {
          const isOpen = open.has(cat.id);
          const learning = cat.id === "learning";
          const panelId = `${uid}-m-${cat.id}`;
          return (
            <li
              key={cat.id}
              className={cn(
                "group/box relative overflow-hidden rounded-md border bg-[linear-gradient(120deg,var(--color-ink-3),var(--color-ink-2)_70%)] transition-colors duration-500",
                learning && "border-dashed",
                isOpen ? "border-signal/60" : "border-line",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "absolute inset-y-0 start-0 w-[3px] origin-top bg-signal transition-transform duration-500",
                  isOpen ? "scale-y-100" : "scale-y-0",
                )}
              />
              <button
                type="button"
                onClick={() => toggle(cat.id)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex w-full items-center gap-4 px-4 py-3.5 sm:px-5"
              >
                <Header cat={cat} i={i} dict={dict} open={isOpen} />
              </button>
              <div
                id={panelId}
                role="region"
                aria-label={cat.name}
                className={cn(
                  "grid transition-[grid-template-rows] duration-500 ease-(--ease-precise)",
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <div className="overflow-hidden" inert={!isOpen}>
                  <div className="border-t border-line px-4 pt-3.5 pb-4 sm:px-5">
                    <p className="text-sm leading-relaxed text-mist">{cat.description}</p>
                    <div className="mt-3">
                      <Tags cat={cat} />
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
