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
import { db } from "@/lib/db";
import { images } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";

export default async function Page() {
  // Fetch published images for the gallery
  const publishedImages = await db
    .select()
    .from(images)
    .where(eq(images.published, true))
    .orderBy(desc(images.createdAt));

  return (
    <>
      <Particles />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ValuesSection />
        <ProgramsSection />
        <GallerySection images={publishedImages} />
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
