import { ButtonLink } from "@/components/ui/button-link";
import { ImageFrame } from "@/components/ui/image-frame";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { experiences } from "@/data/content";
import { cn } from "@/lib/cn";

export function ExperiencesSection() {
  return (
    <section
      className="section-space scroll-mt-24 bg-[#0d0a08] text-white"
      id="experiences"
    >
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            description="Each brief is built around experiences that feel richly private rather than visibly extravagant, with travel designed to support the mood instead of interrupt it."
            eyebrow="Signature Experiences"
            invert
            title="Travel moments shaped for depth, not display."
          />
        </Reveal>

        <div className="mt-14 space-y-6">
          {experiences.map((experience, index) => (
            <Reveal key={experience.title} delay={index * 90}>
              <article className="overflow-hidden rounded-[36px] border border-white/10 bg-white/[0.035]">
                <div className="grid gap-0 lg:grid-cols-12">
                  <div className={cn("lg:col-span-7", index % 2 === 1 && "lg:order-2")}>
                    <ImageFrame
                      alt={experience.title}
                      className="h-[320px] rounded-none border-none shadow-none lg:h-full lg:min-h-[430px]"
                      scene={experience.scene}
                    />
                  </div>

                  <div className={cn("flex lg:col-span-5", index % 2 === 1 && "lg:order-1")}>
                    <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                      <div>
                        <p className="eyebrow text-[#d9ba87]">
                          {String(index + 1).padStart(2, "0")} / {experience.kicker}
                        </p>
                        <h3 className="headline-display mt-5 text-[2.7rem] sm:text-[3.4rem] lg:text-[4rem]">
                          {experience.title}
                        </h3>
                        <p className="mt-5 max-w-xl text-base leading-8 text-white/70">
                          {experience.description}
                        </p>
                      </div>

                      <div className="mt-10 border-t border-white/10 pt-6">
                        <p className="text-sm leading-7 text-white/56">
                          {experience.detail}
                        </p>
                        <ButtonLink
                          className="mt-8 text-[#f7f1e8]"
                          href="#inquiry"
                          variant="ghost"
                        >
                          Enquire About This Experience
                        </ButtonLink>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
