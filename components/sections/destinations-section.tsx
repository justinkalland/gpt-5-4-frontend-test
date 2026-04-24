import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImageFrame } from "@/components/ui/image-frame";
import { destinations } from "@/data/content";
import { cn } from "@/lib/cn";

export function DestinationsSection() {
  return (
    <section className="section-space scroll-mt-24" id="destinations">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            description="Aurelia’s destination list is deliberately edited: places best experienced through the right residence, the right pace, and the right introductions."
            eyebrow="Featured Destinations"
            title="A small collection of places with extraordinary emotional range."
          />
        </Reveal>

        <div className="mt-14 grid gap-5 sm:gap-6 xl:grid-cols-12">
          {destinations.map((destination, index) => (
            <Reveal
              key={destination.name}
              className={cn("group", destination.layoutClassName)}
              delay={index * 70}
            >
              <article className="h-full">
                <ImageFrame
                  alt={`${destination.name}, ${destination.region}`}
                  className={cn(
                    "h-full transition duration-500 group-hover:-translate-y-1",
                    destination.heightClassName,
                  )}
                  scene={destination.scene}
                >
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-5 sm:p-6">
                    <div>
                      <p className="eyebrow text-white/55">{destination.region}</p>
                      <h3 className="headline-display mt-3 text-[2rem] text-white sm:text-[2.5rem]">
                        {destination.name}
                      </h3>
                      <p className="mt-3 max-w-[22rem] text-sm leading-7 text-white/68 sm:text-[0.96rem]">
                        {destination.descriptor}
                      </p>
                    </div>
                    <span className="mb-1 hidden text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-[#d9ba87] transition duration-300 group-hover:translate-x-1 sm:block">
                      Discover
                    </span>
                  </div>
                </ImageFrame>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
