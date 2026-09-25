import { LineMotif, Logo, Reveal, SectionHeading, SpotlightCard } from "@/components/ui";
import type { Dictionary } from "@/i18n/dictionaries/en";

type Props = { index: string; label: string; dict: Dictionary["about"]; name: string; role: string };

/**
 * 02 — About
 * Designed to fit one screen: hook + one continuous paragraph, and a
 * "business card" (name, role, tools) for visitors who won't read the text.
 */
export function About({ index, label, dict, name, role }: Props) {
  return (
    <section
      id="about"
      className="flex min-h-[calc(100dvh-4.5rem)] items-center border-t border-line py-7 md:py-16 lg:py-10"
    >
      <div className="container-page grid w-full items-center gap-6 md:gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Text */}
        <div className="lg:col-span-8">
          <SectionHeading index={index} label={label} />

          <Reveal delay={80}>
            <h2 className="mt-5 max-w-2xl text-[1.625rem] leading-[1.15] md:mt-9 md:text-h2">
              <span className="text-mist">{dict.hookLead}</span> <span>{dict.hookTail}</span>
            </h2>
          </Reveal>

          <Reveal delay={160} className="mt-6 max-w-2xl space-y-4 md:mt-8 md:space-y-5 lg:max-w-none">
            {dict.body.map((paragraph, p) => (
              <p key={p} className="text-[0.9375rem] leading-[1.65] text-mist md:text-lead lg:text-[1.125rem] lg:leading-[1.7]">
                {paragraph.map((seg, i) =>
                  seg.hl ? (
                    <span key={i} className="text-bone">
                      {seg.t}
                    </span>
                  ) : (
                    <span key={i}>{seg.t}</span>
                  ),
                )}
              </p>
            ))}
          </Reveal>
        </div>

        {/* Business card */}
        <Reveal delay={240} className="w-full max-w-md justify-self-center lg:col-span-4 lg:max-w-none">
          <SpotlightCard className="flex flex-col justify-between gap-5 p-5 sm:aspect-[1.6] sm:gap-10 sm:p-8 lg:aspect-auto lg:min-h-72 lg:p-7">
            <div className="flex items-start justify-between">
              <Logo size={32} className="sm:size-[38px]" />
              <LineMotif width="w-14" className="mt-3" />
            </div>

            <div>
              <p className="font-display text-[1.375rem] leading-tight font-bold tracking-[-0.02em] sm:text-[1.75rem] rtl:tracking-normal">
                {name}
              </p>
              <p className="mt-0.5 text-[0.9375rem] text-mist sm:mt-1 sm:text-base">{role}</p>

              <ul className="mt-4 flex flex-wrap gap-1.5 sm:mt-6 sm:gap-2">
                {dict.tools.map((tool) => (
                  <li
                    key={tool}
                    dir="ltr"
                    className="rounded-full border border-line bg-ink/40 px-2.5 py-1 text-xs font-medium text-bone transition-colors duration-200 hover:border-signal sm:px-3 sm:py-1.5 sm:text-[0.8125rem]"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
