import { cn } from "@/lib/cn";
import { LineMotif } from "./LineMotif";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  index: string; // "01"
  label: string; // "Selected work"
  title?: string; // optional large heading under the label
  intro?: string;
  className?: string;
};

/** 01 ━━━━━━━━● SELECTED WORK — then an optional headline. */
export function SectionHeading({ index, label, title, intro, className }: SectionHeadingProps) {
  return (
    <Reveal className={cn("max-w-3xl", className)}>
      <div className="flex items-center gap-4">
        <span className="eyebrow text-signal">{index}</span>
        <LineMotif width="w-16 md:w-24" />
        <span className="eyebrow pl-2">{label}</span>
      </div>
      {title && <h2 className="mt-8 text-h2">{title}</h2>}
      {intro && <p className="mt-5 text-lead text-mist">{intro}</p>}
    </Reveal>
  );
}
