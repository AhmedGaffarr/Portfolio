import Image from "next/image";
import depiLogo from "@/assets/logos/depi.png";
import { Reveal, SectionHeading, SpotlightCard } from "@/components/ui";
import type { Dictionary } from "@/i18n/dictionaries/en";

type Props = { index: string; label: string; dict: Dictionary["achievements"] };

function Icon({ kind, alt }: { kind: string; alt: string }) {
  if (kind === "depi") {
    return (
      <span className="grid size-16 shrink-0 place-items-center rounded-xl bg-white p-2 ring-1 ring-line">
        <Image src={depiLogo} alt={alt} sizes="64px" className="max-h-full w-auto object-contain" />
      </span>
    );
  }
  // gold star
  return (
    <span aria-hidden className="grid size-16 shrink-0 place-items-center rounded-xl bg-[#f5b90b]/12 ring-1 ring-[#f5b90b]/40">
      <svg width="30" height="30" viewBox="0 0 24 24">
        <path
          d="M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.49l-5.87 3.09 1.12-6.54L2.5 9.41l6.56-.95L12 2.5z"
          fill="#f5b90b"
        />
      </svg>
    </span>
  );
}

/** 08 — Achievements: two milestone cards side by side. */
export function Achievements({ index, label, dict }: Props) {
  return (
    <section id="achievements" className="section-y border-t border-line">
      <div className="container-page">
        <SectionHeading index={index} label={label} title={dict.title} className="[&_h2]:mt-5 md:[&_h2]:mt-6" />
        <ul className="mt-8 grid gap-4 md:mt-10 lg:grid-cols-2 lg:gap-5">
          {dict.items.map((item, i) => (
            <Reveal as="li" key={item.id} delay={i * 100} className="h-full">
              <SpotlightCard className="flex h-full flex-col gap-5 p-6 sm:flex-row sm:items-start md:p-7">
                <Icon kind={item.icon} alt={item.logoAlt} />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                    <p className="text-sm font-semibold text-signal">{item.org}</p>
                    <span className="font-mono text-xs text-mist rtl:font-sans">{item.date}</span>
                  </div>
                  <h3 className="mt-2 font-display text-[1.25rem] leading-snug font-bold tracking-[-0.01em] rtl:tracking-normal">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.65] text-mist">{item.description}</p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
