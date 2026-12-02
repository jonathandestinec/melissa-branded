import Image from "next/image";
import { Stagger, StaggerItem } from "@/components/motion";
import { Section } from "@/components/ui";
import { work } from "./work";
import { WorkVideo } from "./work-video";

// A slight, fixed tilt per print, so the grid feels like photos laid on a table.
const tilt = [-2.2, 1.6, -1.1, 2.4, 1.2, -2, 1.8, -1.4];

/** Melissa's real work as instant-photo prints: two across on phones, four on desktop. */
export function WorkSection() {
  return (
    <Section
      id="work"
      label="Our work"
      title="Made for real businesses."
      intro="Branding and print Melissa has made for clients, from the first design to the finished piece."
    >
      <Stagger className="mt-14 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-4">
        {work.map((item, i) => (
          <StaggerItem key={item.src}>
            <figure
              className="group bg-white p-2 pb-3 shadow-[0_2px_4px_rgb(0_0_0/0.06),0_14px_30px_rgb(0_0_0/0.10)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-10 hover:scale-[1.03] hover:rotate-0 motion-reduce:transform-none sm:p-3 sm:pb-4"
              style={{ rotate: `${tilt[i % tilt.length]}deg` }}
            >
              <div className="bg-mist relative aspect-[4/5] [transform:translateZ(0)] overflow-hidden">
                {item.video ? (
                  <WorkVideo src={item.src} poster={item.video.poster} label={item.alt} />
                ) : (
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 300px, 50vw"
                    className="object-cover"
                  />
                )}
              </div>
              <figcaption className="mt-2.5 flex items-baseline gap-2 sm:mt-3">
                <span className="text-muted font-mono text-[10px] tracking-[0.1em] whitespace-nowrap">
                  NO. {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-navy truncate text-[13px] sm:text-sm">{item.caption}</span>
              </figcaption>
            </figure>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
