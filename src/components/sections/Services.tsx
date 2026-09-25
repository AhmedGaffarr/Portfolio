import { Reveal, SectionHeading, SpotlightCard } from "@/components/ui";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cn } from "@/lib/cn";

type Props = { index: string; label: string; dict: Dictionary["services"] };

/**
 * 06 — Services
 * Each card opens with the client's problem as a question, then points to the
 * service that answers it: Question → Service → What → Result → CTA.
 */
export function Services({ index, label, dict }: Props) {
  return (
    <section
      id="services"
      className="flex min-h-[calc(100dvh-4.5rem)] items-center border-t border-line py-14 md:py-16 lg:py-8"
    >
      <div className="container-page w-full">
        <SectionHeading index={index} label={label} title={dict.title} className="[&_h2]:mt-5 md:[&_h2]:mt-6" />

        <div className="mt-8 grid gap-4 md:mt-10 lg:grid-cols-3 lg:gap-5 [@media(max-height:820px)]:lg:mt-7">
          {dict.items.map((item, i) => (
            <Reveal key={item.id} delay={i * 100} className="h-full">
              <SpotlightCard
                className={cn(
                  "flex h-full flex-col p-6 xl:p-7 [@media(max-height:820px)]:lg:p-5",
                  item.featured && "border-signal/50 shadow-[0_30px_80px_-40px_var(--color-signal)]",
                )}
              >
                {/* top row */}
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-signal">{String(i + 1).padStart(2, "0")}</span>
                  {item.featured && (
                    <span className="rounded-sm bg-signal px-2 py-0.5 text-[0.6875rem] font-semibold text-on-signal">
                      {dict.featured}
                    </span>
                  )}
                </div>

                {/* the client's problem, as a question */}
                <h3 className="mt-4 font-display text-[1.3125rem] leading-[1.3] font-bold tracking-[-0.015em] text-balance xl:text-[1.4375rem] rtl:tracking-normal [@media(max-height:760px)]:lg:mt-3 [@media(max-height:760px)]:lg:text-[1.25rem]">
                  {item.question}
                </h3>

                {/* → the service that answers it */}
                <div className="mt-5 flex items-center gap-3 [@media(max-height:760px)]:lg:mt-3">
                  <span aria-hidden className="flex w-8 items-center text-signal">
                    <span className="h-px flex-1 bg-current" />
                    <svg width="7" height="9" viewBox="0 0 7 9" className="-ms-px rtl:-scale-x-100">
                      <path d="M0 0l7 4.5L0 9z" fill="currentColor" />
                    </svg>
                  </span>
                  <p className="font-display text-[1rem] font-bold text-signal">{item.name}</p>
                </div>

                <dl className="mt-5 space-y-4 border-t border-line pt-5 [@media(max-height:820px)]:lg:mt-4 [@media(max-height:820px)]:lg:space-y-3 [@media(max-height:820px)]:lg:pt-4">
                  <div>
                    <dt className="eyebrow font-bold text-bone">{dict.labels.what}</dt>
                    <dd className="mt-1.5 text-sm leading-[1.6] text-mist">{item.what}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow font-bold text-bone">{dict.labels.result}</dt>
                    <dd className="mt-1.5 text-sm leading-[1.6] text-bone">{item.result}</dd>
                  </div>
                </dl>

                {/* pushes the button to the bottom so all three line up; keeps at least 1.5rem gap */}
                <div aria-hidden className="min-h-6 flex-1 [@media(max-height:820px)]:lg:min-h-5" />

                <a
                  href="#contact"
                  data-service={item.id}
                  className={cn(
                    "group inline-flex h-11 items-center justify-center gap-2 rounded-md text-sm font-semibold transition-colors duration-200",
                    "[@media(max-height:760px)]:lg:h-10",
                    item.featured
                      ? "bg-signal text-on-signal hover:bg-signal-hover"
                      : "border border-line text-bone hover:border-signal",
                  )}
                >
                  {dict.cta}
                  <svg
                    aria-hidden
                    width="13"
                    height="13"
                    viewBox="0 0 14 14"
                    fill="none"
                    className="transition-transform duration-300 ease-(--ease-precise) group-hover:translate-x-[4px] rtl:-scale-x-100 rtl:group-hover:-translate-x-[4px]"
                  >
                    <path d="M1 7h11M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
                  </svg>
                </a>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
