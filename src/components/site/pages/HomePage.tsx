"use client";

import { HomeHero } from "@/components/site/sections/HomeHero";
import { TrustStrip } from "@/components/site/sections/TrustStrip";
import { ServicesOverview } from "@/components/site/sections/ServicesOverview";
import { HowWeWork } from "@/components/site/sections/HowWeWork";
import { FeaturedWork } from "@/components/site/sections/FeaturedWork";
import { EngagementPrinciples } from "@/components/site/sections/EngagementPrinciples";
import { WhyPlatinaTech } from "@/components/site/sections/WhyPlatinaTech";
import { FaqSection } from "@/components/site/sections/FaqSection";
import { CTABand } from "@/components/site/sections/CTABand";

export function HomePage() {
  return (
    <>
      <HomeHero />
      <TrustStrip />
      <ServicesOverview />
      <FeaturedWork />
      <HowWeWork />
      <EngagementPrinciples />
      <WhyPlatinaTech />
      <FaqSection />
      <CTABand />
    </>
  );
}
