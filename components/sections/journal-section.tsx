import { ButtonLink } from "@/components/ui/button-link";
import { ImageFrame } from "@/components/ui/image-frame";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { journalStories } from "@/data/content";

export function JournalSection() {
  const [featuredStory, ...otherStories] = journalStories;

  return (
    <section className="section-space scroll-mt-24" id="journal">
      <div className="container-shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-3xl">
            <SectionHeading
              description="Notes from the Aurelia desk on destinations, residences, pacing, and the quieter shifts shaping contemporary luxury travel."
              eyebrow="Journal"
              title="An editorial lens on travel with atmosphere."
            />
          </Reveal>

          <Reveal delay={120}>
            <ButtonLink
              className="text-[var(--foreground)]"
              href="#inquiry"
              variant="ghost"
            >
              Begin With An Editor
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
          <Reveal>
            <article className="group flex h-full flex-col overflow-hidden rounded-[36px] border border-black/10 bg-[#fff9ef] rich-shadow">
              <ImageFrame
                alt={featuredStory.title}
                className="h-[360px] rounded-none border-none shadow-none sm:h-[460px]"
                scene={featuredStory.scene}
              />
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 lg:p-10">
                <div>
                  <p className="eyebrow text-[var(--accent-deep)]">
                    {featuredStory.category}
                  </p>
                  <h3 className="headline-display mt-4 text-[2.5rem] text-[var(--foreground)] sm:text-[3.2rem]">
                    {featuredStory.title}
                  </h3>
                  <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--muted)]">
                    {featuredStory.excerpt}
                  </p>
                </div>
                <ButtonLink
                  className="mt-8 text-[var(--foreground)]"
                  href="#inquiry"
                  variant="ghost"
                >
                  Continue Reading
                </ButtonLink>
              </div>
            </article>
          </Reveal>

          <div className="grid gap-6">
            {otherStories.map((story, index) => (
              <Reveal key={story.title} delay={(index + 1) * 90}>
                <article className="group overflow-hidden rounded-[34px] border border-black/10 bg-[#fff9ef] rich-shadow">
                  <div className="grid gap-0 md:grid-cols-[0.92fr_1.08fr] lg:grid-cols-1">
                    <ImageFrame
                      alt={story.title}
                      className="h-[250px] rounded-none border-none shadow-none md:h-full md:min-h-[260px] lg:h-[260px]"
                      scene={story.scene}
                    />
                    <div className="flex flex-col justify-between p-6 sm:p-7">
                      <div>
                        <p className="eyebrow text-[var(--accent-deep)]">
                          {story.category}
                        </p>
                        <h3 className="mt-4 text-[1.65rem] font-semibold leading-tight tracking-[-0.03em] text-[var(--foreground)]">
                          {story.title}
                        </h3>
                        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                          {story.excerpt}
                        </p>
                      </div>

                      <ButtonLink
                        className="mt-6 text-[var(--foreground)]"
                        href="#inquiry"
                        variant="ghost"
                      >
                        Continue Reading
                      </ButtonLink>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
