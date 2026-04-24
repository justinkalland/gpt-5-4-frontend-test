import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of use for Aurelia Private Journeys.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[var(--background)] pt-24">
      <section className="container-shell pb-20 pt-10 sm:pt-16">
        <div className="max-w-4xl">
          <p className="eyebrow text-[var(--accent-deep)]">Terms</p>
          <h1 className="headline-display mt-6 text-[3.4rem] sm:text-[4.6rem]">
            Terms for the use of this website.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[var(--muted)]">
            This website is provided for informational and inquiry purposes.
            Submission of an inquiry does not create a contractual relationship
            or guarantee travel availability.
          </p>
          <ButtonLink
            className="mt-8 text-[var(--foreground)]"
            href="/"
            variant="ghost"
          >
            Return Home
          </ButtonLink>
        </div>

        <div className="mt-14 space-y-10 rounded-[36px] border border-black/10 bg-[#fff8ef] p-6 sm:p-8 lg:p-10">
          <section>
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[var(--foreground)]">
              Website content
            </h2>
            <p className="mt-4 text-base leading-8 text-[var(--muted)]">
              All written content, artwork, layout, and branding on this site are
              presented as part of the Aurelia Private Journeys brand experience
              and may not be reused without permission.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[var(--foreground)]">
              Inquiry submissions
            </h2>
            <p className="mt-4 text-base leading-8 text-[var(--muted)]">
              Travel requests are reviewed individually. Any itinerary concepts,
              pricing, and availability remain subject to confirmation and may
              change prior to booking.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[var(--foreground)]">
              External links
            </h2>
            <p className="mt-4 text-base leading-8 text-[var(--muted)]">
              External social links are provided for convenience only. Aurelia is
              not responsible for the content or privacy practices of third-party
              websites.
            </p>
          </section>
        </div>
      </section>
    </main>
  );
}
