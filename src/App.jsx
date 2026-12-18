import React, { lazy, Suspense, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
// Hero replaced by About as the first screen, kept in case it comes back
// import Hero from './components/Hero.jsx';
import TopBar from './components/TopBar.jsx';
import GlobalBackground from './components/Layout.jsx';
import Navigation from './components/CyberpunkNavigation.jsx';
import About from './components/About.jsx';
import SEO from './components/SEO.jsx';
import { LanguageProvider } from './context/LanguageContext.jsx';
import { useLanguage } from './context/useLanguage';
import Cursor from './components/Cursor.jsx';
import CookieConsent from './components/CookieConsent.jsx';
import { usePathname, projectSlugFrom, labRouteFrom, scrollToId } from './router/navigation';

// Below-the-fold sections (gsap, carousel, contact form…) load in their own chunks
const Skills = lazy(() => import('./components/Skills.jsx'));
const ExperienceHistory = lazy(() => import('./components/ExperienceHistory.jsx'));
const Resume = lazy(() => import('./components/Resume.jsx'));
const Work = lazy(() => import('./components/Work.jsx'));
const Footer = lazy(() => import('./components/Footer.jsx'));
const TourGuide = lazy(() => import('./components/TourGuide.jsx'));
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage.jsx'));
const LabPage = lazy(() => import('./pages/LabPage.jsx'));
const LabPiecePage = lazy(() => import('./pages/LabPiecePage.jsx'));

const SkipLink = () => {
  const { t } = useLanguage();
  return <a href="#main" className="skip-link">{t.a11y.skipToContent}</a>;
};

function App() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();
  const slug = projectSlugFrom(pathname);
  const lab = labRouteFrom(pathname);
  const home = !slug && !lab;

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
    // Sections load lazily, so the browser can't jump to a shared /#works or /#contact link on its own
    if (window.location.hash) scrollToId(window.location.hash.slice(1), 'instant');
  }, []);

  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
      <Cursor />
      <div className={`app-container ${visible ? 'visible' : ''}`}>
        <SkipLink />
        {/* Project and Lab pages set their own title, description and preview image */}
        {home && <SEO />}
        <GlobalBackground>
          <Navigation />
          {home && (
            <Suspense fallback={null}>
              <TourGuide />
            </Suspense>
          )}
          <main id="main" tabIndex={-1} className="outline-none">
            {slug || lab ? (
              <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
                {slug && <CaseStudyPage slug={slug} />}
                {lab && (lab.slug ? <LabPiecePage key={lab.slug} slug={lab.slug} /> : <LabPage />)}
                <Footer />
              </Suspense>
            ) : (
              <>
                {/* <Hero /> */}
                <TopBar />
                <About />
                <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
                  <Skills />
                  <ExperienceHistory />
                  <Resume />
                  <Work />
                  <Footer />
                </Suspense>
              </>
            )}
          </main>
          {/* Same stacking context as the nav and Sugar, so the open mobile menu covers it */}
          <CookieConsent />
        </GlobalBackground>
      </div>
      </MotionConfig>
    </LanguageProvider>
  );
}

export default App;
