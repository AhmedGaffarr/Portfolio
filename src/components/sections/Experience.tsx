import { LineMotif, Reveal, SectionHeading, SpotlightCard } from "@/components/ui";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cn } from "@/lib/cn";

type Props = { index: string; label: string; dict: Dictionary["experience"] };

/**
 * 05 — Experience
 * A short timeline: each entry shows date, name and organization, then
 * Challenge → Action → Result side by side. Most recent first.
 */
export function Experience({ index, label, dict }: Props) {
  const steps = [
    { key: "challenge", label: dict.labels.challenge },
    { key: "action", label: dict.labels.action },
    { key: "result", label: dict.labels.result },
  ] as const;

  return (
    <section
      id="experience"
      className="flex min-h-[calc(100dvh-4.5rem)] items-center border-t border-line py-14 md:py-16 lg:py-8"
    >
      <div className="container-page w-full">
        <SectionHeading index={index} label={label} title={dict.title} className="[&_h2]:mt-5 md:[&_h2]:mt-6 [@media(max-height:760px)]:[&_h2]:mt-3 [@media(max-height:760px)]:lg:[&_h2]:text-[2rem]" />

        {/* timeline */}
        <ol className="relative mt-7 space-y-4 md:mt-8 md:ps-10 [@media(max-height:820px)]:md:mt-6 [@media(max-height:760px)]:lg:mt-4 [@media(max-height:760px)]:lg:space-y-3">
          {/* rail */}
          <span aria-hidden className="absolute inset-y-3 start-[0.4375rem] hidden w-px bg-line md:block" />

          {dict.items.map((item, i) => (
            <Reveal as="li" key={item.id} delay={i * 110} className="relative">
              {/* node on the rail */}
              <span
                aria-hidden
                className={cn(
                  "absolute top-6 -start-10 hidden size-[15px] place-items-center rounded-full border bg-ink md:grid",
                  "border-signal",
                )}
              >
                <span className="size-[7px] rounded-full bg-signal" />
                {item.ongoing && (
                  <span className="absolute inset-0 animate-ping rounded-full border border-signal opacity-50 [animation-duration:2.4s]" />
                )}
              </span>

              <SpotlightCard className="p-5 md:p-6 [@media(max-height:820px)]:md:px-5 [@media(max-height:820px)]:md:py-4">
                {/* Header: name + organization, date on the far side */}
                <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between md:gap-8">
                  <div className="min-w-0">
                    <h3 className="font-display text-[1.125rem] leading-snug font-bold tracking-[-0.01em] md:text-[1.25rem] rtl:tracking-normal">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-sm text-mist">{item.org}</p>
                    {/* tools used */}
                    <ul className="mt-3 flex flex-wrap gap-1.5 [@media(max-height:820px)]:md:mt-2">
                      {item.tools.map((tool) => (
                        <li
                          key={tool.name}
                          title={tool.learning ? dict.inProgress : undefined}
                          className={cn(
                            "rounded-sm border px-2 py-0.5 text-xs font-medium",
                            tool.learning
                              ? "border-dashed border-line-strong text-mist"
                              : "border-line bg-ink/50 text-bone",
                          )}
                        >
                          {tool.name}
                          {tool.learning && <span className="ms-1.5 text-fog">· {dict.inProgress}</span>}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="order-first flex shrink-0 flex-wrap items-center gap-3 md:order-none md:flex-col md:items-end md:gap-1.5 md:pt-1">
                    <span className="font-mono text-xs whitespace-nowrap text-signal rtl:font-sans">{item.date}</span>
                    <span className="flex items-center gap-1.5">
                      <span className="rounded-sm border border-line-strong px-2 py-0.5 text-[0.6875rem] font-medium text-bone">
                        {dict.type}
                      </span>
                      {item.ongoing && (
                        <span className="rounded-sm border border-signal/40 bg-signal/10 px-2 py-0.5 text-[0.6875rem] font-medium text-signal">
                          {dict.ongoing}
                        </span>
                      )}
                    </span>
                  </div>
                </div>

                {/* Challenge → Action → Result */}
                <div className="mt-4 grid gap-5 border-t border-line pt-4 md:grid-cols-3 md:gap-6 [@media(max-height:820px)]:md:mt-3 [@media(max-height:820px)]:md:pt-3">
                  {steps.map((step, s) => (
                    <div key={step.key} className="min-w-0">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[0.6875rem] text-signal">{String(s + 1).padStart(2, "0")}</span>
                        <span className="eyebrow font-bold text-bone">{step.label}</span>
                        {s < steps.length - 1 && (
                          <LineMotif width="flex-1" dot={s === steps.length - 2} className="hidden md:flex" />
                        )}
                      </div>
                      <p
                        className={cn(
                          "mt-2 text-sm leading-[1.6] [@media(max-height:820px)]:md:mt-1.5 [@media(max-height:820px)]:md:leading-[1.5]",
                          step.key === "result" ? "text-bone" : "text-mist",
                        )}
                      >
                        {item[step.key]}
                      </p>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
