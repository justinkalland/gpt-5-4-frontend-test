import Link from "next/link";

import { legalLinks, navigation, socialLinks } from "@/data/content";

export function SiteFooter() {
  return (
    <footer className="bg-[#0b0807] text-[#f6f1e8]">
      <div className="container-shell py-14 sm:py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.12fr_0.78fr_0.82fr_0.82fr]">
          <div className="max-w-md">
            <Link className="inline-block" href="#top">
              <span className="headline-display block text-[2rem] tracking-[0.2em]">
                AURELIA
              </span>
              <span className="mt-1 block text-[0.56rem] font-semibold uppercase tracking-[0.44em] text-white/55">
                Private Journeys
              </span>
            </Link>
            <p className="mt-6 text-sm leading-7 text-white/58">
              Bespoke travel for travellers who value atmosphere, access, and
              the quiet confidence of a deeply considered itinerary.
            </p>
          </div>

          <div>
            <p className="eyebrow text-[#d9ba87]">Navigation</p>
            <ul className="mt-5 space-y-3 text-sm text-white/62">
              {navigation.map((item) => (
                <li key={item.label}>
                  <Link className="transition duration-300 hover:text-white" href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-[#d9ba87]">Contact</p>
            <div className="mt-5 space-y-3 text-sm text-white/62">
              <a
                className="block transition duration-300 hover:text-white"
                href="mailto:journeys@aureliaprivatejourneys.com"
              >
                journeys@aureliaprivatejourneys.com
              </a>
              <a
                className="block transition duration-300 hover:text-white"
                href="tel:+442037698480"
              >
                +44 (0)20 3769 8480
              </a>
            </div>
          </div>

          <div>
            <p className="eyebrow text-[#d9ba87]">Elsewhere</p>
            <div className="mt-5 space-y-3 text-sm text-white/62">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  className="block transition duration-300 hover:text-white"
                  href={item.href}
                  rel="noreferrer"
                  target="_blank"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-white/38 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Aurelia Private Journeys</p>
          <div className="flex flex-wrap gap-5">
            {legalLinks.map((item) => (
              <Link
                key={item.label}
                className="transition duration-300 hover:text-white/72"
                href={item.href}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
