import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Privacy policy for Aurelia Private Journeys.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[var(--background)] pt-24">
      <section className="container-shell pb-20 pt-10 sm:pt-16">
        <div className="max-w-4xl">
          <p className="eyebrow text-[var(--accent-deep)]">Privacy</p>
          <h1 className="headline-display mt-6 text-[3.4rem] sm:text-[4.6rem]">
            A discreet approach to personal information.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[var(--muted)]">
            Aurelia Private Journeys handles enquiry details with restraint and
            care. This policy outlines the information we collect through this
            website and how it is used.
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
              Information collected
            </h2>
            <p className="mt-4 text-base leading-8 text-[var(--muted)]">
              When you complete the inquiry form, we collect the contact and
              trip-planning details you provide, including destination interest,
              travel timing, guest count, email address, and any additional notes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[var(--foreground)]">
              How the information is used
            </h2>
            <p className="mt-4 text-base leading-8 text-[var(--muted)]">
              Information submitted through the site is used solely to review
              travel requests, respond to inquiries, and improve the planning
              experience. Aurelia does not sell personal data or use it for
              unrelated marketing activity.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[var(--foreground)]">
              Retention and access
            </h2>
            <p className="mt-4 text-base leading-8 text-[var(--muted)]">
              Inquiry information is retained only as long as reasonably required
              to manage correspondence and planning. To request deletion or a copy
              of your information, contact{" "}
              <a
                className="text-[var(--foreground)] underline decoration-[var(--accent-deep)] underline-offset-4"
                href="mailto:privacy@aureliaprivatejourneys.com"
              >
                privacy@aureliaprivatejourneys.com
              </a>
              .
            </p>
          </section>
        </div>
      </section>
    </main>
  );
}
