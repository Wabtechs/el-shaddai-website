import { Particles } from "@/components/particles";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { ValuesSection } from "@/components/values-section";
import { ProgramsSection } from "@/components/programs-section";
import { GallerySection } from "@/components/gallery-section";
import { LiveSection } from "@/components/live-section";
import { PrayerFormSection } from "@/components/prayer-form-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { BibleVersesSection } from "@/components/bible-verses-section";
import { CtaSection } from "@/components/cta-section";
import { SiteFooter } from "@/components/site-footer";

export default function Page() {
  return (
    <>
      <Particles />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ValuesSection />
        <ProgramsSection />
        <GallerySection />
        <LiveSection />
        <PrayerFormSection />
        <TestimonialsSection />
        <BibleVersesSection />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
