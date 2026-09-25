import interior1 from "@/assets/projects/interior/01-home.jpg";
import interior2 from "@/assets/projects/interior/02-featured.jpg";
import interior3 from "@/assets/projects/interior/03-projects.jpg";
import interior4 from "@/assets/projects/interior/04-project-nav.jpg";
import interior5 from "@/assets/projects/interior/05-menu.jpg";
import interior6 from "@/assets/projects/interior/06-contact.jpg";
import kora1 from "@/assets/projects/koravision/01-landing.jpg";
import kora2 from "@/assets/projects/koravision/02-analyze.jpg";
import kora3 from "@/assets/projects/koravision/03-live.jpg";
import kora4 from "@/assets/projects/koravision/04-tactical.jpg";
import kora5 from "@/assets/projects/koravision/05-architecture.jpg";
import nilo1 from "@/assets/projects/nilometer/01-welcome.jpg";
import nilo2 from "@/assets/projects/nilometer/02-answer.jpg";
import nilo3 from "@/assets/projects/nilometer/03-help.jpg";
import { Reveal, SectionHeading } from "@/components/ui";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { type Media, ProjectsExplorer } from "./ProjectsExplorer";

type Props = { index: string; label: string; dict: Dictionary["projects"] };

// Screenshots per project (same order as `captions`) + cover index.
const media: Media = {
  koravision: { images: [kora1, kora2, kora3, kora4, kora5], cover: 0 },
  nilometer: { images: [nilo1, nilo2, nilo3], cover: 0 },
  interior: { images: [interior1, interior2, interior3, interior4, interior5, interior6], cover: 0 },
};

/** 07 — Projects */
export function Projects({ index, label, dict }: Props) {
  return (
    <section id="projects" className="flex min-h-[calc(100dvh-4.5rem)] items-center border-t border-line py-14 md:py-16 lg:py-10">
      <div className="container-page w-full">
        <SectionHeading index={index} label={label} title={dict.title} className="[&_h2]:mt-5 md:[&_h2]:mt-6" />
        <Reveal delay={80} className="mt-8 md:mt-10 [@media(max-height:760px)]:lg:mt-6">
          <ProjectsExplorer dict={dict} media={media} />
        </Reveal>
      </div>
    </section>
  );
}
