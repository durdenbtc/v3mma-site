import SiteShell from "@/components/SiteShell";
import Hero from "@/components/Hero";
// Seasonal promo slot, off between campaigns. Restore both lines to bring it back;
// offer details live in src/lib/blackFriday.ts.
// import BlackFriday from "@/components/BlackFriday";
import Disciplines from "@/components/Disciplines";
import VideoShowcase from "@/components/VideoShowcase";
import Coach from "@/components/Coach";
import Gallery from "@/components/Gallery";
import FreeTrial from "@/components/FreeTrial";
import PricingPreview from "@/components/PricingPreview";
import Reviews from "@/components/Reviews";
import Schedule from "@/components/Schedule";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <SiteShell>
      <Hero />
      {/* <BlackFriday /> */}
      <Disciplines />
      <VideoShowcase />
      <Coach />
      <Gallery />
      <FreeTrial />
      <PricingPreview />
      <Reviews />
      <Schedule />
      <FAQ />
      <Contact />
      <CTA />
    </SiteShell>
  );
}
