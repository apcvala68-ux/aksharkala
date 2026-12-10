import Hero from "@/components/landing/Hero";
import TempleDivider from "@/components/landing/TempleDivider";
import CraftStrip from "@/components/landing/CraftStrip";
import LegacySection from "@/components/landing/LegacySection";
import OccasionsSection from "@/components/landing/OccasionsSection";
import WhySection from "@/components/landing/WhySection";
import ProcessSection from "@/components/landing/ProcessSection";
import TestimonialSection from "@/components/landing/TestimonialSection";
import CollectionsSection from "@/components/landing/CollectionsSection";
import CtaSection from "@/components/landing/CtaSection";

export default function Home() {
  return (
    <>
      <Hero />
      <TempleDivider />
      <CraftStrip />
      <LegacySection />
      <OccasionsSection />
      <TempleDivider />
      <WhySection />
      <ProcessSection />
      <TestimonialSection />
      <CollectionsSection />
      <CtaSection />
    </>
  );
}
