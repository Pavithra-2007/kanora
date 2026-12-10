import { CultureSection } from '@/features/landing/culture-section';
import { FeatureOverview } from '@/features/landing/feature-overview';
import { Hero } from '@/features/landing/hero';
import { LearningJourney } from '@/features/landing/learning-journey';
import { SiteFooter } from '@/components/layout/site-footer';

export default async function LandingPage({ searchParams }: { searchParams: Promise<{ logout?: string }> }) {
  const params = await searchParams;
  return (
    <>
      {params.logout === 'unconfirmed' ? <p className="logout-banner" role="status">You are signed out here, but the server-side logout could not be confirmed.</p> : null}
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
