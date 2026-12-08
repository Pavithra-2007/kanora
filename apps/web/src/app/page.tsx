import { CultureSection } from '@/features/landing/culture-section';
import { FeatureOverview } from '@/features/landing/feature-overview';
import { Hero } from '@/features/landing/hero';
import { LearningJourney } from '@/features/landing/learning-journey';

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeatureOverview />
      <LearningJourney />
      <CultureSection />
    </>
  );
}
