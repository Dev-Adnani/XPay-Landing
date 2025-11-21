"use client";

import Hero from "@/components/blocks/hero";
import { Footer } from "@/components/blocks/footer";
import { FAQ } from "@/components/blocks/faq-section";
import { CtaCard } from "@/components/blocks/call-to-action-cta";
import { TestimonialsSection } from "@/components/blocks/testimonials-section";
import { PricingSection } from "@/components/blocks/pricing-section";
import { IndustriesSection } from "@/components/blocks/industries-section";
import { WhyChooseSection } from "@/components/blocks/why-choose-section";
import { Logos3 } from "@/components/blocks/logos-section";
import { FeaturesSection } from "@/components/blocks/features-section";
import { handleExternalRedirect } from "@/lib/utils";

export default function Home() {
  const handleGetAccess = () => {
    handleExternalRedirect();
  };

  const handleTalkToFounder = () => {
    handleExternalRedirect();
  };

  const handleGetInTouch = () => {
    handleExternalRedirect();
  };

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans dark:bg-black overflow-x-hidden">
      <Hero />
      <Logos3 />
      <FeaturesSection />
      <WhyChooseSection />
      <IndustriesSection />
      <PricingSection onButtonClick={handleGetInTouch} />
      <TestimonialsSection />
      <CtaCard
        onPrimaryClick={handleGetAccess}
        onSecondaryClick={handleTalkToFounder}
      />
      <FAQ />
      <Footer />
    </div>
  );
}
