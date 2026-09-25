import portrait from "@/assets/ahmed-portrait.jpg";
import { Button, LineMotif, Reveal } from "@/components/ui";
import { InteractivePortrait } from "@/components/ui/InteractivePortrait";
import { TerminalGreeting } from "@/components/ui/TerminalGreeting";
import { profile } from "@/data/profile";
import type { Dictionary } from "@/i18n/dictionaries/en";

type Props = { dict: Dictionary["hero"] };

/**
 * 01 — Hero
 * Greeting (terminal) → Name (largest type on the site) → Role → USP → CTAs, plus portrait.
 * Entrance is staged: type → rise → line draws → supporting text → actions.
 */
export function Hero({ dict }: Props) {
  return (
    <section id="home" className="relative flex min-h-dvh items-center overflow-hidden pt-18">
      <div className="container-page grid items-center gap-14 py-16 md:py-20 lg:grid-cols-12 lg:gap-10 lg:py-10">
        {/* Text */}
        <div className="lg:col-span-7">
          <TerminalGreeting text={dict.greeting} delay={250} />

          <Reveal onLoad delay={150} className="mt-6 md:mt-8">
            <h1 className="font-display text-hero font-extrabold rtl:leading-[1.05] rtl:tracking-normal">
              <span className="block">{dict.firstName}</span>
              <span className="block">
                {dict.lastName}
                <span className="text-signal">.</span>
              </span>
            </h1>
          </Reveal>

          <Reveal onLoad delay={450} className="mt-8 flex items-center gap-5 md:mt-10">
            <LineMotif width="w-14 md:w-20" />
            <p className="ps-1 font-display text-h3 font-semibold text-bone">{dict.role}</p>
          </Reveal>

          <Reveal onLoad delay={600}>
            <p className="mt-6 max-w-xl text-lead text-mist md:mt-8">
              {dict.uspBefore}
              <span className="text-bone">{dict.uspHighlight}</span>
              {dict.uspAfter}
            </p>
          </Reveal>

          <Reveal onLoad delay={750} className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center md:mt-12">
            <Button href="#projects">{dict.ctaWork}</Button>
            <Button href={profile.cv} variant="secondary" icon="down" download="Ahmed-Hassan-CV.pdf">
              {dict.ctaCv}
            </Button>
          </Reveal>
        </div>

        {/* Portrait */}
        <Reveal
          onLoad
          delay={350}
          className="w-full max-w-[260px] justify-self-center sm:max-w-[290px] lg:col-span-5 lg:max-w-[340px] lg:justify-self-end lg:me-12 xl:me-16"
        >
          <InteractivePortrait src={portrait} alt={dict.photoAlt} skills={dict.skills} />
        </Reveal>
      </div>

      {/* Scroll hint (desktop) */}
      <a
        href="#about"
        aria-label={dict.scroll}
        className="absolute bottom-8 hidden items-center gap-4 text-mist transition-colors hover:text-bone lg:[@media(min-height:820px)]:flex ltr:left-[max(2rem,calc((100vw-76rem)/2))] rtl:right-[max(2rem,calc((100vw-76rem)/2))]"
      >
        <span className="eyebrow">{dict.scroll}</span>
        <span aria-hidden className="relative h-px w-12 overflow-hidden bg-line">
          <span className="absolute inset-y-0 start-0 w-3 bg-signal [animation:scroll-hint_2.2s_var(--ease-drive)_infinite] rtl:[--hint-travel:-40px]" />
        </span>
      </a>
    </section>
  );
}
