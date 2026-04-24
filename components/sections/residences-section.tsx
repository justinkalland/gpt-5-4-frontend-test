import { ButtonLink } from "@/components/ui/button-link";
import { ImageFrame } from "@/components/ui/image-frame";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { residences } from "@/data/content";

export function ResidencesSection() {
  return (
    <section
      className="section-space scroll-mt-24 bg-[#120f0d] text-white"
      id="residences"
    >
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            description="We source exclusive villas, estates, ryokans, and alpine homes that anchor the entire emotional tempo of the journey."
            eyebrow="Residences & Stays"
            invert
            title="Stays with the intimacy of a home and the discipline of a great hotel."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {residences.map((residence, index) => (
            <Reveal key={residence.title} delay={index * 90}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[34px] border border-white/10 bg-white/[0.04] transition duration-500 hover:-translate-y-1">
                <ImageFrame
                  alt={`${residence.title}, ${residence.location}`}
                  className="h-[320px] rounded-none border-none shadow-none"
                  scene={residence.scene}
                />

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="eyebrow text-[#d9ba87]">{residence.location}</p>
                  <h3 className="headline-display mt-4 text-[2.15rem] text-white">
                    {residence.title}
                  </h3>
                  <p className="mt-4 flex-1 text-sm leading-7 text-white/66">
                    {residence.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {residence.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-white/62"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <ButtonLink
                    className="mt-8 text-[#f7f1e8]"
                    href="#inquiry"
                    variant="ghost"
                  >
                    Request A Similar Stay
                  </ButtonLink>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
