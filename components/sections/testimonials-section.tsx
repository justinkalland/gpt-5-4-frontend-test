import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/data/content";

export function TestimonialsSection() {
  return (
    <section className="section-space border-t border-black/10 bg-[#efe4d5]">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            align="center"
            description="Aurelia is built by repeat clients, private introductions, and a planning approach designed to feel calm from the outside and exacting behind the scenes."
            eyebrow="Client Perspective"
            title="Trusted by travellers who know the difference between luxury and noise."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.attribution} delay={index * 90}>
              <figure className="flex h-full flex-col justify-between rounded-[32px] border border-black/10 bg-[#fbf4e7]/92 p-6 sm:p-8">
                <div>
                  <span className="headline-display text-6xl text-[var(--accent-deep)]">
                    “
                  </span>
                  <blockquote className="mt-4 text-lg leading-9 tracking-[-0.01em] text-[var(--foreground)]">
                    {testimonial.quote}
                  </blockquote>
                </div>
                <figcaption className="mt-10 border-t border-black/10 pt-5 text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-[var(--muted)]">
                  {testimonial.attribution}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
