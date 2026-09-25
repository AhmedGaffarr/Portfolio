import { Reveal, SectionHeading } from "@/components/ui";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { SkillsPanels } from "./SkillsPanels";

type Props = { index: string; label: string; dict: Dictionary["skills"] };

/**
 * 04 — Skills
 * Five categories, closed by default. Clicking one extends it sideways (desktop)
 * or downward (phones) to show its description and skills.
 */
export function Skills({ index, label, dict }: Props) {
  return (
    <section
      id="skills"
      className="flex min-h-[calc(100dvh-4.5rem)] items-center border-t border-line py-14 md:py-16 lg:py-8"
    >
      <div className="container-page w-full">
        <SectionHeading index={index} label={label} title={dict.title} className="[&_h2]:mt-5 md:[&_h2]:mt-6" />
        <Reveal delay={80} className="mt-7 md:mt-9">
          <SkillsPanels dict={dict} />
        </Reveal>
      </div>
    </section>
  );
}
