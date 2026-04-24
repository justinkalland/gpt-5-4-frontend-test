"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { navigation } from "@/data/content";
import { cn } from "@/lib/cn";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 28);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "py-3" : "py-5",
        )}
      >
        <div className="container-shell">
          <div
            className={cn(
              "flex items-center justify-between gap-6 rounded-full border px-4 py-3 transition-all duration-500 sm:px-6 lg:px-7",
              scrolled
                ? "border-white/10 bg-[#0f0c0a]/82 shadow-[0_25px_80px_-40px_rgba(0,0,0,0.7)] backdrop-blur-xl"
                : "border-white/12 bg-white/[0.04] backdrop-blur-md",
            )}
          >
            <Link
              className="shrink-0 text-white"
              href="#top"
              onClick={() => setMenuOpen(false)}
            >
              <span className="headline-display block text-[1.75rem] tracking-[0.22em]">
                AURELIA
              </span>
              <span className="mt-0.5 block text-[0.54rem] font-semibold uppercase tracking-[0.42em] text-white/58">
                Private Journeys
              </span>
            </Link>

            <nav className="hidden items-center gap-8 text-[0.78rem] font-semibold uppercase tracking-[0.26em] text-white/66 lg:flex">
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  className="transition duration-300 hover:text-white"
                  href={item.href}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="hidden lg:block">
              <Link className="btn-primary" href="#inquiry">
                <span>Plan Your Journey</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <button
              aria-controls="mobile-menu"
              aria-expanded={menuOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white transition duration-300 hover:bg-white/10 lg:hidden"
              onClick={() => setMenuOpen((open) => !open)}
              type="button"
            >
              <span className="sr-only">Toggle menu</span>
              <div className="relative h-4 w-5">
                <span
                  className={cn(
                    "absolute left-0 top-0 h-px w-5 bg-current transition duration-300",
                    menuOpen && "translate-y-[7px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 top-[7px] h-px w-5 bg-current transition duration-300",
                    menuOpen && "opacity-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 top-[14px] h-px w-5 bg-current transition duration-300",
                    menuOpen && "-translate-y-[7px] -rotate-45",
                  )}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-40 bg-[#0b0807]/96 px-5 pb-8 pt-28 text-white transition duration-500 lg:hidden",
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0",
        )}
        id="mobile-menu"
      >
        <div className="container-shell flex h-full flex-col rounded-[34px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
          <div className="flex-1 space-y-4">
            {navigation.map((item) => (
              <Link
                key={item.label}
                className="block border-b border-white/10 py-4 text-[1.3rem] font-semibold tracking-[-0.03em] text-white/82 transition duration-300 hover:text-white"
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="space-y-6 border-t border-white/10 pt-6">
            <Link
              className="btn-primary w-full"
              href="#inquiry"
              onClick={() => setMenuOpen(false)}
            >
              <span>Plan Your Journey</span>
              <span aria-hidden="true">→</span>
            </Link>
            <div className="space-y-2 text-sm leading-7 text-white/56">
              <p>Private itineraries shaped around residences, charter, and rare local access.</p>
              <p>Planning desk: journeys@aureliaprivatejourneys.com</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
