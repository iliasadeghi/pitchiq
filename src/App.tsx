import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import { lazy, Suspense } from 'react';
import { BackToTop } from './components/layout/BackToTop';
import { Footer } from './components/layout/Footer';
import { HeadlineChips } from './components/layout/HeadlineChips';
import { Navbar } from './components/layout/Navbar';
import { SkipLink } from './components/layout/SkipLink';
import { Hero } from './components/sections/Hero';
import { useTheme } from './hooks/useTheme';

// Below-the-fold sections load in their own chunks.
const QuizGrid = lazy(() => import('./components/sections/QuizGrid'));
const Duel = lazy(() => import('./components/sections/duel/Duel'));
const Leaderboard = lazy(() => import('./components/sections/Leaderboard'));
const Ranks = lazy(() => import('./components/sections/Ranks'));
const WeeklyCup = lazy(() => import('./components/sections/WeeklyCup'));
const Faq = lazy(() => import('./components/sections/Faq'));
const FinalCta = lazy(() => import('./components/sections/FinalCta'));

export default function App() {
  const { theme, toggle } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <SkipLink />
        <Navbar theme={theme} onToggleTheme={toggle} />
        <main id="main">
          <HeadlineChips />
          <Hero />
          {/* Reserve height so late-loading sections do not shift the footer. */}
          <Suspense fallback={<div aria-hidden="true" className="min-h-[200vh]" />}>
            <QuizGrid />
            <Duel />
            <Leaderboard />
            <Ranks />
            <WeeklyCup />
            <Faq />
            <FinalCta />
          </Suspense>
        </main>
        <Footer />
        <BackToTop />
      </LazyMotion>
    </MotionConfig>
  );
}
