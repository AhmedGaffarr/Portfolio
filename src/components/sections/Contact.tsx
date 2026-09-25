"use client";

import { useState } from "react";
import { Reveal, SectionHeading, SpotlightCard } from "@/components/ui";
import { profile } from "@/data/profile";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { ContactForm } from "./ContactForm";

type Props = {
  index: string;
  label: string;
  dict: Dictionary["contact"];
  services: { id: string; name: string }[];
};

/** Egypt flag — SVG so it renders on Windows too (flag emoji don't). */
function EgyptFlag() {
  return (
    <svg aria-hidden width="20" height="14" viewBox="0 0 30 20" className="shrink-0 overflow-hidden rounded-[2px] ring-1 ring-line">
      <rect width="30" height="20" fill="#000" />
      <rect width="30" height="13.34" fill="#fff" />
      <rect width="30" height="6.67" fill="#ce1126" />
      <circle cx="15" cy="10" r="1.9" fill="#c09300" />
    </svg>
  );
}

const icons = {
  email: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3.5 6.5l8.5 6 8.5-6" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  phone: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M5 4h3.5l1.5 4-2 1.5a11 11 0 005.5 5.5l1.5-2 4 1.5V18a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  ),
  whatsapp: (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="currentColor"
        d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 001.8-1.2 2.2 2.2 0 00.1-1.2c0-.1-.2-.2-.5-.3z"
      />
    </svg>
  ),
};

function CopyButton({ value, labels }: { value: string; labels: { copy: string; copied: string } }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setDone(true);
          setTimeout(() => setDone(false), 1600);
        } catch {}
      }}
      className="shrink-0 rounded-sm border border-line px-2 py-1 text-xs text-mist transition-colors hover:border-signal hover:text-bone"
    >
      {done ? labels.copied : labels.copy}
    </button>
  );
}

/** 10 — Contact: direct contact on one side, a 4-field form on the other. */
export function Contact({ index, label, dict, services }: Props) {
  const rows = [
    { key: "email", label: dict.labels.email, value: profile.email, href: `mailto:${profile.email}`, flag: false, copy: profile.email },
    { key: "phone", label: dict.labels.phone, value: profile.phone, href: `tel:${profile.phoneE164}`, flag: true, copy: profile.phoneE164 },
    { key: "whatsapp", label: dict.labels.whatsapp, value: profile.phone, href: profile.whatsapp, flag: true, copy: profile.phoneE164 },
  ] as const;

  return (
    <section id="contact" className="flex min-h-[calc(100dvh-4.5rem)] items-center border-t border-line py-14 md:py-16 lg:py-10">
      <div className="container-page grid w-full gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: direct contact */}
        <div className="min-w-0 lg:col-span-5">
          <SectionHeading index={index} label={label} />
          <Reveal delay={80}>
            <h2 className="mt-6 text-h2 md:mt-8">{dict.title}</h2>
            <p className="mt-4 max-w-md text-mist">{dict.intro}</p>
          </Reveal>

          <Reveal delay={160} className="mt-8">
            <p className="eyebrow">{dict.direct}</p>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {rows.map((r) => (
                <li key={r.key} className="flex items-center gap-4 py-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-md border border-line bg-ink-2 text-signal">{icons[r.key]}</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-mist">{r.label}</p>
                    <a
                      href={r.href}
                      {...(r.key === "whatsapp" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      dir="ltr"
                      className="mt-0.5 flex items-center gap-2 font-medium text-bone transition-colors hover:text-signal rtl:justify-end"
                    >
                      {r.flag && <EgyptFlag />}
                      <span className="truncate">{r.value}</span>
                    </a>
                  </div>
                  <CopyButton value={r.copy} labels={dict} />
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2.5 rounded-md bg-[#25d366] px-5 text-sm font-semibold text-[#0b0d10] transition-opacity hover:opacity-90"
              >
                {icons.whatsapp}
                {dict.whatsappCta}
              </a>
              <span className="text-sm text-mist">{dict.location}</span>
            </div>
          </Reveal>
        </div>

        {/* Right: form */}
        <Reveal delay={200} className="min-w-0 lg:col-span-7 lg:self-center">
          <SpotlightCard className="p-6 md:p-8">
            <h3 className="text-h3">{dict.form.title}</h3>
            <div className="mt-6">
              <ContactForm dict={dict.form} services={services} />
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
