// file: src/pages/landing/LandingPage.tsx
import { LandingNav } from "./LandingNav";
import { LandingHero } from "./LandingHero";
import { LandingFeatures } from "./LandingFeatures";
import { LandingPricing } from "./LandingPricing";
import { LandingFaq } from "./LandingFaq";
import { LandingFooter } from "./LandingFooter";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-bg-app text-text-primary">
      <LandingNav />
      <LandingHero />
      <LandingFeatures />
      <LandingPricing />
      <LandingFaq />
      <LandingFooter />
    </div>
  );
}
