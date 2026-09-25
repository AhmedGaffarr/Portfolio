import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

type Props = {
  src: StaticImageData;
  alt: string;
  sizes: string;
  className?: string;
  imageClassName?: string;
  style?: CSSProperties;
  preload?: boolean;
};

/** A screenshot shown on a simple laptop: bezel + screen + base. */
export function LaptopMockup({ src, alt, sizes, className, imageClassName, style, preload }: Props) {
  return (
    <div className={cn("relative mx-auto w-full", className)} style={style}>
      {/* lid */}
      <div className="rounded-t-[0.9rem] border border-b-0 border-line-strong bg-[#0d0f13] p-[3.2%] pb-[2.4%] shadow-[0_30px_60px_-30px_var(--c-shadow)]">
        <div className="relative mx-auto mb-[1.6%] size-1.5 rounded-full bg-[#2a2f38]" aria-hidden />
        <div className="relative aspect-[16/10] overflow-hidden rounded-[0.2rem] bg-ink">
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            placeholder="blur"
            preload={preload}
            className={cn("object-cover object-top", imageClassName)}
          />
        </div>
      </div>
      {/* base */}
      <div aria-hidden className="relative -mx-[6%] h-3 rounded-b-xl border border-line-strong bg-[linear-gradient(to_bottom,#3a3f49,#1d2128)] sm:h-4">
        <span className="absolute start-1/2 top-0 h-1.5 w-[16%] -translate-x-1/2 rounded-b-md bg-[#11141a] rtl:translate-x-1/2" />
      </div>
    </div>
  );
}
