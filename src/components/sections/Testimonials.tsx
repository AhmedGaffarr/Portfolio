import Image from "next/image";
import mostaqlLogo from "@/assets/logos/mostaql.png";
import { Reveal, SectionHeading, SpotlightCard } from "@/components/ui";
import type { Dictionary } from "@/i18n/dictionaries/en";

type Props = { index: string; label: string; dict: Dictionary["testimonials"] };

function Stars({ label }: { label: string }) {
  return (
    <span role="img" aria-label={label} className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" aria-hidden>
          <path d="M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.49l-5.87 3.09 1.12-6.54L2.5 9.41l6.56-.95L12 2.5z" fill="#f5b90b" />
        </svg>
      ))}
    </span>
  );
}

/** 09 — Testimonials: real client words, name, role and a verifiable profile link. */
export function Testimonials({ index, label, dict }: Props) {
  return (
    <section id="testimonials" className="section-y border-t border-line">
      <div className="container-page">
        <SectionHeading index={index} label={label} title={dict.title} className="[&_h2]:mt-5 md:[&_h2]:mt-6" />

        <ul className="mt-8 grid gap-5 md:mt-10">
          {dict.items.map((t) => (
            <Reveal as="li" key={t.id} delay={80}>
              <SpotlightCard className="relative mx-auto max-w-4xl p-7 md:p-10">
                {/* big quote mark */}
                <svg aria-hidden width="56" height="44" viewBox="0 0 56 44" className="text-signal/25 rtl:-scale-x-100">
                  <path
                    d="M0 44V26C0 11 7 2.5 21 0l2 6C15 8.5 11.5 13 11 20h11v24H0zm33 0V26c0-15 7-23.5 21-26l2 6c-8 2.5-11.5 7-12 14h11v24H33z"
                    fill="currentColor"
                  />
                </svg>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <Stars label={dict.rating} />
                  <span className="rounded-sm border border-signal/40 bg-signal/10 px-2 py-0.5 text-xs font-medium text-signal">{t.tag}</span>
                </div>

                <blockquote className="mt-5">
                  <p className="font-display text-[1.5rem] leading-[1.4] font-semibold italic text-balance md:text-[2rem] rtl:leading-[1.6]">
                    {t.quote}
                  </p>
                </blockquote>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-6">
                  <div className="flex items-center gap-4">
                    <span aria-hidden className="grid size-12 place-items-center rounded-full bg-signal/15 font-display text-lg font-bold text-signal ring-1 ring-signal/30">
                      {t.name.charAt(0)}
                    </span>
                    <div>
                      <p className="font-display text-[1.0625rem] font-bold">{t.name}</p>
                      <p className="text-sm text-mist">
                        {t.role} <span className="text-fog">·</span> {t.source}
                      </p>
                    </div>
                  </div>

                  {/* proof: Mostaql profile */}
                  <a
                    href={t.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${dict.proof}: ${t.name}`}
                    className="group inline-flex h-11 items-center gap-2.5 rounded-md border border-line bg-ink/40 ps-1.5 pe-4 text-sm font-medium text-bone transition-colors hover:border-signal"
                  >
                    <Image src={mostaqlLogo} alt="" width={32} height={32} className="size-8 rounded-sm" />
                    {dict.proof}
                    <svg
                      aria-hidden
                      width="12"
                      height="12"
                      viewBox="0 0 14 14"
                      fill="none"
                      className="transition-transform duration-300 ease-(--ease-precise) group-hover:translate-x-[2px] group-hover:-translate-y-[2px] rtl:-scale-x-100 rtl:group-hover:-translate-x-[2px]"
                    >
                      <path d="M3 11L11 3M5 3h6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
                    </svg>
                  </a>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
