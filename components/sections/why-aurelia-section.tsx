import { Reveal } from "@/components/ui/reveal";
import { whyAurelia } from "@/data/content";
import { cn } from "@/lib/cn";

function FeatureGlyph({ kind }: { kind: (typeof whyAurelia)[number]["icon"] }) {
  const common = "h-12 w-12 text-[var(--accent-deep)]";

  if (kind === "concierge") {
    return (
      <svg aria-hidden="true" className={common} viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="16" r="6.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 37c2.5-6.5 7-9.75 12-9.75S33.5 30.5 36 37" stroke="currentColor" strokeWidth="1.5" />
        <path d="M9 11h6M33 11h6" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
      </svg>
    );
  }

  if (kind === "network") {
    return (
      <svg aria-hidden="true" className={common} viewBox="0 0 48 48" fill="none">
        <circle cx="14" cy="14" r="4.5" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="34" cy="14" r="4.5" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="24" cy="32" r="4.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M18 16.5 24 27.5 30 16.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }

  if (kind === "itinerary") {
    return (
      <svg aria-hidden="true" className={common} viewBox="0 0 48 48" fill="none">
        <rect x="10" y="9" width="28" height="30" rx="6" stroke="currentColor" strokeWidth="1.5" />
        <path d="M18 18h12M18 24h12M18 30h8" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
      </svg>
    );
  }

  if (kind === "access") {
    return (
      <svg aria-hidden="true" className={common} viewBox="0 0 48 48" fill="none">
        <path d="M16 22c0-6 4-10 8-10s8 4 8 10v12H16Z" stroke="currentColor" strokeWidth="1.5" />
        <rect x="11" y="22" width="26" height="16" rx="8" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="24" cy="30" r="2.5" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" className={common} viewBox="0 0 48 48" fill="none">
      <path d="M10 30 18 18l8 12 12-18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
      <circle cx="10" cy="30" r="3" fill="currentColor" />
      <circle cx="18" cy="18" r="3" fill="currentColor" />
      <circle cx="26" cy="30" r="3" fill="currentColor" />
      <circle cx="38" cy="12" r="3" fill="currentColor" />
    </svg>
  );
}

export function WhyAureliaSection() {
  return (
    <section className="section-space scroll-mt-24" id="about">
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
          <Reveal>
            <div className="surface-dark rich-shadow rounded-[36px] border border-white/10 p-8 sm:p-10 lg:sticky lg:top-28">
              <p className="eyebrow text-[#d9ba87]">Why Aurelia</p>
              <h2 className="headline-display mt-6 text-[3.1rem] sm:text-[4rem] lg:text-[4.8rem]">
                One discreet team, from first brief to final arrival.
              </h2>
              <p className="mt-6 max-w-[34rem] text-base leading-8 text-white/70">
                We work like an editorial desk for travel: listening carefully,
                cutting away noise, and shaping each itinerary with emotional
                clarity, operational rigor, and access earned over years of trust.
              </p>

              <div className="mt-12 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
                <div>
                  <p className="eyebrow text-white/42">Continuity</p>
                  <p className="mt-3 text-sm leading-7 text-white/68">
                    One planning editor from brief to return.
                  </p>
                </div>
                <div>
                  <p className="eyebrow text-white/42">Calm</p>
                  <p className="mt-3 text-sm leading-7 text-white/68">
                    Anticipatory service without performative excess.
                  </p>
                </div>
                <div>
                  <p className="eyebrow text-white/42">Access</p>
                  <p className="mt-3 text-sm leading-7 text-white/68">
                    Residences, tables, guides, and timings not publicly packaged.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-px overflow-hidden rounded-[36px] border border-black/10 bg-black/10 sm:grid-cols-2">
            {whyAurelia.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 80}>
                <article
                  className={cn(
                    "h-full bg-[#fbf5ea] p-7 sm:p-8",
                    index === whyAurelia.length - 1 && "sm:col-span-2",
                  )}
                >
                  <FeatureGlyph kind={feature.icon} />
                  <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em] text-[var(--foreground)]">
                    {feature.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-[0.96rem]">
                    {feature.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
