import Image, { type StaticImageData } from "next/image";
import nileLogo from "@/assets/logos/nile-university.png";
import rctwsLogo from "@/assets/logos/rctws.png";
import { Reveal, SectionHeading, SpotlightCard } from "@/components/ui";
import { profile } from "@/data/profile";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cn } from "@/lib/cn";

type Props = { index: string; label: string; dict: Dictionary["education"] };

/** Logos keep their own colours, so they sit on a white plate in both themes. */
function LogoPlate({ src, alt, wide = false }: { src: StaticImageData; alt: string; wide?: boolean }) {
  return (
    <span
      className={cn(
        "grid h-14 shrink-0 place-items-center rounded-xl bg-white p-2 ring-1 ring-line",
        wide ? "w-24" : "w-14",
      )}
    >
      <Image src={src} alt={alt} className="max-h-full w-auto object-contain" sizes="96px" />
    </span>
  );
}

function CardTop({ logo, type }: { logo: React.ReactNode; type: string }) {
  return (
    <div className="flex items-center gap-4">
      {logo}
      <span className="flex items-center gap-2.5">
        <span aria-hidden className="size-1.5 rounded-full bg-signal" />
        <span className="eyebrow">{type}</span>
      </span>
    </div>
  );
}

/**
 * 03 — Education
 * Two cards side by side: the degree and the certificate. Fits one screen on desktop.
 */
export function Education({ index, label, dict }: Props) {
  const { degree, cert } = dict;

  return (
    <section
      id="education"
      className="flex min-h-[calc(100dvh-4.5rem)] items-center border-t border-line py-14 md:py-16 lg:py-10"
    >
      <div className="container-page w-full">
        <SectionHeading index={index} label={label} title={dict.title} className="[&_h2]:mt-6 md:[&_h2]:mt-7" />

        <div className="mt-8 grid gap-5 md:mt-10 lg:grid-cols-2 lg:gap-6">
          {/* Degree */}
          <Reveal delay={80} className="h-full">
            <SpotlightCard className="flex h-full flex-col p-6 md:p-8">
              <CardTop logo={<LogoPlate src={nileLogo} alt={degree.logoAlt} />} type={degree.type} />

              <h3 className="mt-6 text-h3">{degree.name}</h3>
              <p className="mt-1.5 text-mist">{degree.school}</p>

              <div className="mt-6 rounded-xl border border-line bg-ink/40 p-4 md:p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="eyebrow">{degree.projectLabel}</p>
                    <p className="mt-2 leading-snug font-medium text-bone">{degree.project}</p>
                  </div>
                  <span className="flex shrink-0 flex-col items-center rounded-lg border border-signal/40 bg-signal/10 px-3 py-1.5">
                    <span className="text-[0.6875rem] text-mist">{degree.gradeLabel}</span>
                    <span className="font-display text-xl leading-none font-bold text-signal">{degree.grade}</span>
                  </span>
                </div>
              </div>

              <dl className="mt-auto grid grid-cols-2 gap-4 pt-6">
                <div>
                  <dt className="eyebrow">{degree.gpaLabel}</dt>
                  <dd className="mt-2">
                    {/* numbers stay left-to-right inside Arabic text */}
                    <bdi dir="ltr" className="inline-flex items-baseline gap-1.5">
                      <span className="font-display text-[1.75rem] leading-none font-bold">{degree.gpa}</span>
                      <span className="text-sm text-mist">{degree.gpaMax}</span>
                    </bdi>
                  </dd>
                  <dd className="mt-1 text-sm text-mist">{degree.honors}</dd>
                </div>
                <div>
                  <dt className="eyebrow">{degree.gradLabel}</dt>
                  <dd className="mt-2 font-display text-[1.75rem] leading-none font-bold">{degree.year}</dd>
                </div>
              </dl>
            </SpotlightCard>
          </Reveal>

          {/* Certificate */}
          <Reveal delay={160} className="h-full">
            <SpotlightCard className="flex h-full flex-col p-6 md:p-8">
              <CardTop logo={<LogoPlate src={rctwsLogo} alt={cert.logoAlt} wide />} type={cert.type} />

              <p className="mt-6 text-sm font-medium text-signal">{cert.kind}</p>
              <h3 className="mt-1.5 text-h3">{cert.name}</h3>
              <p className="mt-1.5 text-mist">{cert.issuer}</p>

              <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-mist">{cert.description}</p>

              <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
                <dl className="flex flex-wrap gap-x-6 gap-y-2">
                  <div>
                    <dt className="sr-only">Date</dt>
                    <dd className="text-sm font-medium text-bone">{cert.dates}</dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <span aria-hidden className="h-3 w-px bg-line-strong" />
                    <dt className="sr-only">Duration</dt>
                    <dd className="text-sm text-mist">{cert.duration}</dd>
                  </div>
                </dl>

                <a
                  href={profile.rctwsCertificate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-10 items-center gap-2 rounded-full border border-line bg-ink/40 px-4 text-sm font-medium text-bone transition-colors duration-200 hover:border-signal"
                >
                  {cert.link}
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
        </div>
      </div>
    </section>
  );
}
