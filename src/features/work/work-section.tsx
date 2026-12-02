import Image from "next/image";
import { Stagger, StaggerItem } from "@/components/motion";
import { Section } from "@/components/ui";
import { work } from "./work";
import { WorkVideo } from "./work-video";

/** A grid of Melissa's real work: two across on phones, four on desktop. */
export function WorkSection() {
  return (
    <Section
      id="work"
      title="Recent work"
      intro="Branding and print Melissa has made for clients, from the first design to the finished piece."
    >
      <Stagger className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {work.map((item) => (
          <StaggerItem key={item.src}>
            <figure className="group">
              <div className="rounded-card bg-mist relative aspect-[4/5] [transform:translateZ(0)] overflow-hidden">
                {item.video ? (
                  <WorkVideo src={item.src} poster={item.video.poster} label={item.alt} />
                ) : (
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 300px, 50vw"
                    className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                  />
                )}
              </div>
              <figcaption className="text-body mt-2.5 text-sm sm:text-[15px]">
                {item.caption}
              </figcaption>
            </figure>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
