import Image, { type StaticImageData } from "next/image";
import github from "@/assets/logos/github.png";
import linkedin from "@/assets/logos/linkedin.png";
import mostaql from "@/assets/logos/mostaql.png";
import upwork from "@/assets/logos/upwork.png";
import { LineMotif, Logo } from "@/components/ui";
import { profile } from "@/data/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

type Props = { lang: Locale; dict: Dictionary["footer"] };

const socials: { name: string; href: string; logo: StaticImageData }[] = [
  { name: "LinkedIn", href: profile.links.linkedin, logo: linkedin },
  { name: "GitHub", href: profile.links.github, logo: github },
  { name: "Upwork", href: profile.links.upwork, logo: upwork },
  { name: "Mostaql", href: profile.links.mostaql, logo: mostaql },
];

function Flag() {
  return (
    <svg aria-hidden width="18" height="12" viewBox="0 0 30 20" className="shrink-0 overflow-hidden rounded-[2px] ring-1 ring-line">
      <rect width="30" height="20" fill="#000" />
      <rect width="30" height="13.34" fill="#fff" />
      <rect width="30" height="6.67" fill="#ce1126" />
      <circle cx="15" cy="10" r="1.9" fill="#c09300" />
    </svg>
  );
}

const Icon = {
  mail: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3.5 6.5l8.5 6 8.5-6" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  phone: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 005.5 5.5l1.5-2 4 1.5V18a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ),
  whatsapp: (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="currentColor"
        d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 001.8-1.2 2.2 2.2 0 00.1-1.2c0-.1-.2-.2-.5-.3z"
      />
    </svg>
  ),
  pin: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 21s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
};

function ColTitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3">
      <span className="eyebrow">{children}</span>
      <LineMotif width="w-8" dot={false} animated={false} tone="line" />
    </p>
  );
}

/** Footer — contact · logo & platforms · about. */
export function Footer({ lang, dict }: Props) {
  const contact = [
    { icon: Icon.mail, label: profile.email, href: `mailto:${profile.email}`, flag: false, ext: false },
    { icon: Icon.phone, label: profile.phone, href: `tel:${profile.phoneE164}`, flag: true, ext: false },
    { icon: Icon.whatsapp, label: profile.phone, href: profile.whatsapp, flag: true, ext: true },
  ];

  return (
    <footer className="border-t border-line bg-ink-2">
      <div className="container-page grid gap-12 py-14 md:grid-cols-3 md:gap-10 md:py-16">
        {/* 1 · Contact */}
        <div>
          <ColTitle>{dict.contactTitle}</ColTitle>
          <ul className="mt-5 space-y-3.5">
            {contact.map((c, i) => (
              <li key={i}>
                <a
                  href={c.href}
                  {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-3 text-sm text-bone transition-colors hover:text-signal"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-md border border-line bg-ink text-signal">{c.icon}</span>
                  <span dir="ltr" className="flex items-center gap-2">
                    {c.flag && <Flag />}
                    {c.label}
                  </span>
                </a>
              </li>
            ))}
            <li className="flex items-center gap-3 text-sm text-mist">
              <span className="grid size-8 shrink-0 place-items-center rounded-md border border-line bg-ink text-signal">{Icon.pin}</span>
              {dict.location}
            </li>
          </ul>
        </div>

        {/* 2 · Logo & platforms */}
        <div className="flex flex-col items-start md:items-center">
          <a href={`/${lang}#home`} aria-label={dict.logoLabel} className="rounded-md p-1 transition-opacity hover:opacity-80">
            <Logo size={72} />
          </a>
          <p className="mt-3 font-display text-sm font-semibold tracking-[0.02em] text-bone rtl:tracking-normal">{dict.role}</p>
          <p className="eyebrow mt-6">{dict.socialTitle}</p>
          <ul className="mt-4 flex gap-3">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  title={s.name}
                  className="block overflow-hidden rounded-lg ring-1 ring-line transition-all duration-300 ease-(--ease-precise) hover:-translate-y-1 hover:ring-2 hover:ring-signal"
                >
                  <Image src={s.logo} alt="" width={44} height={44} className="size-11 object-cover" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* 3 · About */}
        <div>
          <ColTitle>{dict.aboutTitle}</ColTitle>
          <p className="mt-5 max-w-sm text-sm leading-[1.7] text-mist">{dict.about}</p>
        </div>
      </div>

      {/* bottom strip */}
      <div className="border-t border-line">
        <div className="container-page grid items-center justify-items-center gap-3 py-5 text-xs text-mist sm:grid-cols-[1fr_auto_1fr]">
          <span aria-hidden className="hidden sm:block" />
          <p className="text-center">
            © {new Date().getFullYear()} {profile.name}. {dict.rights}
          </p>
          <a href={`/${lang}#home`} className="group inline-flex items-center gap-2 transition-colors hover:text-bone sm:justify-self-end">
            {dict.backToTop}
            <svg aria-hidden width="12" height="12" viewBox="0 0 14 14" fill="none" className="transition-transform duration-300 group-hover:-translate-y-0.5">
              <path d="M7 13V2M3 6l4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
