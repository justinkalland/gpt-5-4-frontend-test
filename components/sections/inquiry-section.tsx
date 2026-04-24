import { TripInquiryForm } from "@/components/sections/trip-inquiry-form";
import { ImageFrame } from "@/components/ui/image-frame";
import { Reveal } from "@/components/ui/reveal";

export function InquirySection() {
  return (
    <section
      className="section-space relative overflow-hidden bg-[#0d0a08] text-white"
      id="inquiry"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(231,201,152,0.14),transparent_28%),linear-gradient(180deg,#120f0d_0%,#0d0a08_100%)]" />

      <div className="container-shell relative">
        <div className="grid gap-8 rounded-[40px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl sm:p-8 lg:grid-cols-[0.82fr_1fr] lg:p-10">
          <Reveal>
            <div className="flex h-full flex-col rounded-[32px] border border-white/10 bg-[#15110f] p-6 sm:p-8">
              <div>
                <p className="eyebrow text-[#d9ba87]">Trip Planning Inquiry</p>
                <h2 className="headline-display mt-6 text-[3rem] sm:text-[4rem]">
                  Begin with a private travel brief.
                </h2>
                <p className="mt-6 max-w-[32rem] text-base leading-8 text-white/68">
                  Share the destination, timing, and atmosphere you have in mind.
                  We will respond with a considered next step, not an automated itinerary.
                </p>
              </div>

              <div className="mt-8 grid gap-6 border-y border-white/10 py-6 sm:grid-cols-2">
                <div>
                  <p className="eyebrow text-white/42">Planning Desk</p>
                  <p className="mt-3 text-sm leading-7 text-white/66">
                    journeys@aureliaprivatejourneys.com
                  </p>
                </div>
                <div>
                  <p className="eyebrow text-white/42">Hours</p>
                  <p className="mt-3 text-sm leading-7 text-white/66">
                    Monday to Saturday, with concierge continuity while travelling.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <ImageFrame
                  alt="A calm luxury residence framed for the inquiry section"
                  className="h-[280px] sm:h-[340px]"
                  scene="architecture"
                >
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="eyebrow text-white/52">What We Shape</p>
                    <p className="mt-3 max-w-[18rem] text-lg leading-snug">
                      Residence sourcing, charter, cultural access, and every transfer in between.
                    </p>
                  </div>
                </ImageFrame>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-[32px] border border-white/10 bg-black/10 p-6 sm:p-8">
              <div className="mb-8">
                <p className="eyebrow text-[#d9ba87]">Private Consultation</p>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-white/56 sm:text-base">
                  Whether you already know where you wish to go or want Aurelia to
                  frame the right idea entirely, this is where the conversation begins.
                </p>
              </div>

              <TripInquiryForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
