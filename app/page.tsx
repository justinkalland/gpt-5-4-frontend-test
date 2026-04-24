import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { DestinationsSection } from "@/components/sections/destinations-section";
import { ExperiencesSection } from "@/components/sections/experiences-section";
import { HeroSection } from "@/components/sections/hero-section";
import { InquirySection } from "@/components/sections/inquiry-section";
import { JournalSection } from "@/components/sections/journal-section";
import { ResidencesSection } from "@/components/sections/residences-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { WhyAureliaSection } from "@/components/sections/why-aurelia-section";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="overflow-x-clip bg-[var(--background)]">
        <HeroSection />
        <DestinationsSection />
        <ExperiencesSection />
        <WhyAureliaSection />
        <ResidencesSection />
        <JournalSection />
        <TestimonialsSection />
        <InquirySection />
      </main>
      <SiteFooter />
    </>
  );
}
