import { CultureSection } from '@/features/landing/culture-section';
import { FeatureOverview } from '@/features/landing/feature-overview';
import { Hero } from '@/features/landing/hero';
import { LearningJourney } from '@/features/landing/learning-journey';
import { SiteFooter } from '@/components/layout/site-footer';

export default function HomePage() {
  return (
    <>
      <main>
        <Hero />
        <FeatureOverview />
        <LearningJourney />
        <CultureSection />
      </main>
      <SiteFooter />
    </>
  );
}
