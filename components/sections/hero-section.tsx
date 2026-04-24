import { ButtonLink } from "@/components/ui/button-link";
import { ImageFrame } from "@/components/ui/image-frame";
import { Reveal } from "@/components/ui/reveal";
import { heroHighlights } from "@/data/content";

export function HeroSection() {
  return (
    <section
      className="relative overflow-hidden bg-[#0b0807] text-[#f7f1e8]"
      id="top"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(231,201,152,0.18),transparent_30%),radial-gradient(circle_at_82%_20%,rgba(164,122,74,0.24),transparent_18%),linear-gradient(180deg,#14100d_0%,#0b0807_66%,#100d0b_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.16),transparent)]" />
      </div>

      <div className="container-shell relative flex min-h-[100svh] items-end py-24 sm:py-28 lg:py-12">
        <div className="grid w-full gap-12 lg:grid-cols-[minmax(0,0.84fr)_minmax(470px,0.78fr)] lg:items-end lg:gap-10">
          <Reveal className="max-w-[690px]">
            <p className="eyebrow text-[#d9ba87]">Bespoke Luxury Travel</p>
            <h1 className="headline-display mt-6 text-[3.5rem] sm:text-[4.8rem] lg:text-[6.4rem] xl:text-[7.15rem]">
              Journeys of rare access, composed with quiet precision.
            </h1>
            <p className="mt-7 max-w-[40rem] text-base leading-8 text-white/70 sm:text-lg">
              Aurelia Private Journeys creates cinematic, deeply tailored
              itineraries across coastlines, cultural capitals, and remote
              landscapes, arranging each residence, arrival, table, and
              transition with the discretion of a private family office.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="#inquiry" variant="primary">
                Plan Your Journey
              </ButtonLink>
              <ButtonLink href="#destinations" variant="secondary">
                Explore Destinations
              </ButtonLink>
            </div>

            <div className="mt-10 grid gap-4 border-t border-white/10 pt-6 text-sm text-white/58 sm:grid-cols-3">
              {heroHighlights.map((highlight) => (
                <p key={highlight} className="leading-7">
                  {highlight}
                </p>
              ))}
            </div>
          </Reveal>

          <div className="relative lg:pb-8">
            <div className="absolute -left-10 top-10 hidden h-40 w-40 rounded-full border border-[#b89461]/20 lg:block" />
            <div className="grid grid-cols-12 gap-4 sm:gap-5">
              <Reveal className="col-span-12 sm:col-span-7 sm:row-span-2" delay={80}>
                <ImageFrame
                  alt="A cinematic Mediterranean coastline with terraced villas"
                  className="h-[420px] sm:h-[620px] lg:h-[720px]"
                  scene="amalfi"
                >
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="eyebrow text-white/58">Coastal arrival</p>
                    <p className="mt-3 max-w-[15rem] text-xl font-medium leading-tight sm:text-2xl">
                      Mediterranean itineraries balanced between residence, sea,
                      and table.
                    </p>
                  </div>
                </ImageFrame>
              </Reveal>

              <Reveal className="col-span-6 sm:col-span-5" delay={160}>
                <ImageFrame
                  alt="A refined private residence with modernist lines"
                  className="h-[208px] sm:h-[298px] lg:h-[334px]"
                  scene="architecture"
                >
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <p className="eyebrow text-white/55">Private residences</p>
                    <p className="mt-2 text-base font-medium leading-tight sm:text-lg">
                      Houses chosen for mood, service, and point of view.
                    </p>
                  </div>
                </ImageFrame>
              </Reveal>

              <Reveal className="col-span-6 sm:col-span-5" delay={260}>
                <ImageFrame
                  alt="A private yacht gliding through calm water at dusk"
                  className="h-[228px] sm:h-[298px] lg:h-[364px]"
                  scene="yacht"
                >
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <p className="eyebrow text-white/55">Charter at dusk</p>
                    <p className="mt-2 text-base font-medium leading-tight sm:text-lg">
                      Seamless passage between hidden anchorages and hotel-grade service.
                    </p>
                  </div>
                </ImageFrame>
              </Reveal>
            </div>

            <Reveal
              className="pointer-events-none absolute -bottom-4 right-2 hidden max-w-xs rounded-[28px] border border-white/10 bg-[#0d0a08]/86 p-5 backdrop-blur-xl lg:block"
              delay={320}
            >
              <p className="eyebrow text-[#d9ba87]">By Referral</p>
              <p className="mt-3 text-sm leading-7 text-white/68">
                Journeys are assembled around private residences, discreet local
                hosts, and end-to-end logistics handled by one editor-led team.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
