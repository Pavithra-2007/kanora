import { CultureSection } from '@/features/landing/culture-section';
import { FeatureOverview } from '@/features/landing/feature-overview';
import { Hero } from '@/features/landing/hero';
import { LearningJourney } from '@/features/landing/learning-journey';
import { SiteFooter } from '@/components/layout/site-footer';
import { HowItWorks } from '@/features/landing/how-it-works';
import { InteractiveLearning } from '@/features/landing/interactive-learning';
import { ScrollReveal } from '@/features/landing/scroll-reveal';
import { CinematicIntro } from '@/features/landing/cinematic-intro';

function currentWordIndex() {
  return Math.floor(Date.now() / 86_400_000);
}

export default async function LandingPage({ searchParams }: { searchParams: Promise<{ logout?: string }> }) {
  const params = await searchParams;
  const wordIndex = currentWordIndex();
  return (
    <>
      <CinematicIntro />
      {params.logout === 'unconfirmed' ? <p className="logout-banner" role="status">You are signed out here, but the server-side logout could not be confirmed.</p> : null}
      <main>
        <Hero />
        <ScrollReveal><FeatureOverview /></ScrollReveal>
        <ScrollReveal><LearningJourney /></ScrollReveal>
        <ScrollReveal><InteractiveLearning wordIndex={wordIndex} /></ScrollReveal>
        <ScrollReveal><HowItWorks /></ScrollReveal>
        <ScrollReveal><CultureSection /></ScrollReveal>
        <section className="landing-final-cta" aria-labelledby="landing-cta-title">
          <div className="landing-final-inner">
            <span aria-hidden="true" className="landing-final-mark">始</span>
            <p>YOUR FIRST SMALL STEP</p>
            <h2 id="landing-cta-title">There is room for you here.</h2>
            <span className="landing-final-copy">Begin with one character, one phrase, one curious question.</span>
            <a href="/register">Start learning <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
